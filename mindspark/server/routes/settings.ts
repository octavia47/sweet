import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/settings
router.get('/', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = 1').get() as any;
    const rows = db.prepare('SELECT * FROM settings').all() as any[];
    const settings: Record<string, string> = {};
    rows.forEach(r => { settings[r.key] = r.value; });
    res.json({ user: { ...user, prefs: user?.prefs_json ? JSON.parse(user.prefs_json) : {} }, settings });
});

// PUT /api/settings
router.put('/', (req, res) => {
    const { user, settings } = req.body;

    if (user) {
        db.prepare('UPDATE users SET name=?, email=?, prefs_json=?, streak=? WHERE id=1').run(
            user.name ?? 'Alex Johnson',
            user.email ?? 'alex@mindspark.app',
            JSON.stringify(user.prefs ?? {}),
            user.streak ?? 5
        );
    }

    if (settings) {
        const upsert = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
        for (const [k, v] of Object.entries(settings)) {
            upsert.run(k, String(v));
        }
    }

    res.json({ success: true });
});

export default router;
