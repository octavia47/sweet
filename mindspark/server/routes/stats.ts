import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/stats
router.get('/', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE id = 1').get() as any;
    const totalNotes = (db.prepare('SELECT COUNT(*) as c FROM notes').get() as any).c;
    const totalTasks = (db.prepare('SELECT COUNT(*) as c FROM tasks').get() as any).c;
    const doneTasks = (db.prepare("SELECT COUNT(*) as c FROM tasks WHERE column_name = 'Done'").get() as any).c;

    const hoursRow = db.prepare(
        "SELECT COALESCE(SUM(hours), 0) as h FROM study_sessions WHERE date >= date('now', '-6 days')"
    ).get() as any;
    const hoursThisWeek = Number((hoursRow.h || 0).toFixed(1));

    const totalCards = (db.prepare('SELECT COUNT(*) as c FROM flashcards').get() as any).c;
    const masteredCards = (db.prepare('SELECT COUNT(*) as c FROM flashcards WHERE interval >= 7').get() as any).c;
    const masteryPct = totalCards > 0 ? Math.round((masteredCards / totalCards) * 100) : 0;

    res.json({
        totalNotes,
        totalTasks,
        doneTasks,
        hoursThisWeek,
        masteryPct,
        streak: user?.streak ?? 5,
        userName: user?.name ?? 'Alex',
        aiInsights: 42,
    });
});

export default router;
