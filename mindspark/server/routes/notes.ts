import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/notes
router.get('/', (req, res) => {
    const { folder, q } = req.query as Record<string, string>;
    let query = 'SELECT * FROM notes';
    const params: any[] = [];
    const conditions: string[] = [];

    if (folder && folder !== 'All Notes') {
        conditions.push('folder = ?');
        params.push(folder);
    }
    if (q) {
        conditions.push('(title LIKE ? OR content LIKE ? OR tags_json LIKE ?)');
        params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }
    if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
    query += ' ORDER BY updated_at DESC';

    const notes = db.prepare(query).all(...params);
    res.json(notes.map((n: any) => ({ ...n, tags: JSON.parse(n.tags_json) })));
});

// GET /api/notes/:id
router.get('/:id', (req, res) => {
    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as any;
    if (!note) return res.status(404).json({ error: 'Note not found' });
    res.json({ ...note, tags: JSON.parse(note.tags_json) });
});

// POST /api/notes
router.post('/', (req, res) => {
    const { title = 'Untitled Note', folder = 'General', content = '', tags = [] } = req.body;
    const result = db.prepare(
        'INSERT INTO notes (title, folder, content, tags_json, image_seed) VALUES (?, ?, ?, ?, ?)'
    ).run(title, folder, content, JSON.stringify(tags), folder.toLowerCase().replace(/\s/g, ''));
    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(result.lastInsertRowid) as any;
    res.status(201).json({ ...note, tags: JSON.parse(note.tags_json) });
});

// PUT /api/notes/:id
router.put('/:id', (req, res) => {
    const existing = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as any;
    if (!existing) return res.status(404).json({ error: 'Note not found' });

    const { title = existing.title, folder = existing.folder, content = existing.content, tags } = req.body;
    const tagsJson = tags !== undefined ? JSON.stringify(tags) : existing.tags_json;

    db.prepare(
        'UPDATE notes SET title=?, folder=?, content=?, tags_json=?, updated_at=datetime(\'now\') WHERE id=?'
    ).run(title, folder, content, tagsJson, req.params.id);

    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as any;
    res.json({ ...note, tags: JSON.parse(note.tags_json) });
});

// DELETE /api/notes/:id
router.delete('/:id', (req, res) => {
    const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);
    res.json({ success: true });
});

export default router;
