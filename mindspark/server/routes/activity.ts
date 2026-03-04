import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/activity  — last 7 days
router.get('/', (req, res) => {
    const sessions = db.prepare(
        "SELECT date, SUM(hours) as hours FROM study_sessions WHERE date >= date('now', '-6 days') GROUP BY date ORDER BY date ASC"
    ).all() as any[];

    // Fill in missing days
    const result = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const name = dayNames[d.getDay()];
        const found = sessions.find(s => s.date === dateStr);
        result.push({ name, date: dateStr, hours: found ? Number(found.hours.toFixed(1)) : 0 });
    }
    res.json(result);
});

// POST /api/activity
router.post('/', (req, res) => {
    const { hours = 1, subject = '' } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const existing = db.prepare('SELECT * FROM study_sessions WHERE date = ? AND subject = ?').get(today, subject) as any;

    if (existing) {
        db.prepare('UPDATE study_sessions SET hours = hours + ? WHERE id = ?').run(hours, existing.id);
    } else {
        db.prepare('INSERT INTO study_sessions (date, hours, subject) VALUES (?, ?, ?)').run(today, hours, subject);
    }
    res.json({ success: true });
});

export default router;
