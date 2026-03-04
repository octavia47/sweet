import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/tasks
router.get('/', (req, res) => {
    const { q } = req.query as Record<string, string>;
    let query = 'SELECT * FROM tasks';
    const params: any[] = [];

    if (q) {
        query += ' WHERE (title LIKE ? OR course LIKE ?)';
        params.push(`%${q}%`, `%${q}%`);
    }
    query += ' ORDER BY column_name, position ASC';
    res.json(db.prepare(query).all(...params));
});

// POST /api/tasks
router.post('/', (req, res) => {
    const { title, course = '', due_date = '', priority = 'Medium', column_name = 'To Do' } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });

    const maxPos = (db.prepare('SELECT MAX(position) as p FROM tasks WHERE column_name = ?').get(column_name) as any)?.p ?? -1;
    const result = db.prepare(
        'INSERT INTO tasks (title, course, due_date, priority, column_name, position) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(title, course, due_date, priority, column_name, maxPos + 1);

    res.status(201).json(db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid));
});

// PUT /api/tasks/:id
router.put('/:id', (req, res) => {
    const existing = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id) as any;
    if (!existing) return res.status(404).json({ error: 'Task not found' });

    const {
        title = existing.title,
        course = existing.course,
        due_date = existing.due_date,
        priority = existing.priority,
        column_name = existing.column_name,
        position = existing.position,
    } = req.body;

    db.prepare(
        'UPDATE tasks SET title=?, course=?, due_date=?, priority=?, column_name=?, position=? WHERE id=?'
    ).run(title, course, due_date, priority, column_name, position, req.params.id);

    res.json(db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id));
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
    const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    db.prepare('DELETE FROM tasks WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

export default router;
