import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'mindspark-super-secret-key-2024';

// Ensure auth columns exist (migration)
try {
    db.exec(`ALTER TABLE users ADD COLUMN password_hash TEXT DEFAULT ''`);
} catch { /* column already exists */ }
try {
    db.exec(`ALTER TABLE users ADD COLUMN username TEXT DEFAULT ''`);
} catch { /* column already exists */ }
try {
    db.exec(`ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'student'`);
} catch { /* column already exists */ }

// Helper: sign token
function signToken(userId: number) {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '30d' });
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
        return res.status(400).json({ error: 'name, email and password are required' });

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing)
        return res.status(409).json({ error: 'An account with this email already exists' });

    const hash = await bcrypt.hash(password, 10);
    const result = db.prepare(
        `INSERT INTO users (name, email, password_hash, streak)
     VALUES (?, ?, ?, 0)`
    ).run(name, email, hash);

    const userId = result.lastInsertRowid as number;
    const token = signToken(userId);
    const user = db.prepare('SELECT id, name, email, streak, avatar_url, role FROM users WHERE id = ?').get(userId);
    res.status(201).json({ token, user });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password)
        return res.status(400).json({ error: 'email and password are required' });

    const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user)
        return res.status(401).json({ error: 'No account found with that email' });

    // Handle legacy seeded user (no password set): allow any password first time
    if (!user.password_hash) {
        const hash = await bcrypt.hash(password, 10);
        db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, user.id);
    } else {
        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid)
            return res.status(401).json({ error: 'Incorrect password' });
    }

    const token = signToken(user.id);
    const { password_hash, ...safeUser } = user;
    res.json({ token, user: safeUser });
});

// GET /api/auth/me  — verify token & return current user
router.get('/me', (req, res) => {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer '))
        return res.status(401).json({ error: 'Not authenticated' });

    try {
        const { userId } = jwt.verify(header.slice(7), JWT_SECRET) as any;
        const user: any = db.prepare('SELECT id, name, email, streak, avatar_url, role FROM users WHERE id = ?').get(userId);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json({ user });
    } catch {
        res.status(401).json({ error: 'Invalid or expired token' });
    }
});

export default router;
