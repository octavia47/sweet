import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/decks
router.get('/', (req, res) => {
    const decks = db.prepare('SELECT * FROM flashcard_decks ORDER BY created_at DESC').all() as any[];
    const result = decks.map(d => {
        const total = (db.prepare('SELECT COUNT(*) as c FROM flashcards WHERE deck_id = ?').get(d.id) as any).c;
        const due = (db.prepare("SELECT COUNT(*) as c FROM flashcards WHERE deck_id = ? AND date(due_date) <= date('now')").get(d.id) as any).c;
        return { ...d, totalCards: total, dueCards: due };
    });
    res.json(result);
});

// POST /api/decks
router.post('/', (req, res) => {
    const { title, subject = '' } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });
    const result = db.prepare('INSERT INTO flashcard_decks (title, subject) VALUES (?, ?)').run(title, subject);
    res.status(201).json(db.prepare('SELECT * FROM flashcard_decks WHERE id = ?').get(result.lastInsertRowid));
});

// DELETE /api/decks/:id
router.delete('/:id', (req, res) => {
    db.prepare('DELETE FROM flashcard_decks WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

// GET /api/decks/:id/cards
router.get('/:id/cards', (req, res) => {
    const cards = db.prepare('SELECT * FROM flashcards WHERE deck_id = ? ORDER BY due_date ASC').all(req.params.id) as any[];
    res.json(cards.map(c => ({ ...c, tags: JSON.parse(c.tags_json) })));
});

// POST /api/decks/:id/cards
router.post('/:id/cards', (req, res) => {
    const { front, back, tags = [] } = req.body;
    if (!front || !back) return res.status(400).json({ error: 'Front and back required' });
    const result = db.prepare(
        'INSERT INTO flashcards (deck_id, front, back, tags_json) VALUES (?, ?, ?, ?)'
    ).run(req.params.id, front, back, JSON.stringify(tags));
    const card = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(result.lastInsertRowid) as any;
    res.status(201).json({ ...card, tags: JSON.parse(card.tags_json) });
});

// PUT /api/cards/:id  — update content or spaced repetition
router.put('/cards/:id', (req, res) => {
    const card = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(req.params.id) as any;
    if (!card) return res.status(404).json({ error: 'Card not found' });

    const { front, back, tags, rating } = req.body;

    let { interval, ease_factor } = card;

    // SM-2 spaced repetition algorithm
    if (rating !== undefined) {
        const q = Number(rating); // 0=again, 1=hard, 2=good, 3=easy
        if (q >= 2) {
            if (card.review_count === 0) interval = 1;
            else if (card.review_count === 1) interval = 6;
            else interval = Math.round(interval * ease_factor);
            ease_factor = Math.max(1.3, ease_factor + 0.1 - (3 - q) * (0.08 + (3 - q) * 0.02));
        } else {
            interval = 1;
        }
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + interval);
    const dueDateStr = dueDate.toISOString().split('T')[0];

    db.prepare(
        'UPDATE flashcards SET front=?, back=?, tags_json=?, interval=?, ease_factor=?, due_date=?, review_count=review_count+1 WHERE id=?'
    ).run(
        front ?? card.front,
        back ?? card.back,
        tags !== undefined ? JSON.stringify(tags) : card.tags_json,
        interval,
        ease_factor,
        rating !== undefined ? dueDateStr : card.due_date,
        req.params.id
    );

    const updated = db.prepare('SELECT * FROM flashcards WHERE id = ?').get(req.params.id) as any;
    res.json({ ...updated, tags: JSON.parse(updated.tags_json) });
});

// DELETE /api/cards/:id
router.delete('/cards/:id', (req, res) => {
    db.prepare('DELETE FROM flashcards WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

export default router;
