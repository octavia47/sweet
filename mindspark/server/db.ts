import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.resolve(__dirname, '../data/mindspark.db');

const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY DEFAULT 1,
    name TEXT NOT NULL DEFAULT 'Alex Johnson',
    email TEXT NOT NULL DEFAULT 'alex@mindspark.app',
    avatar_url TEXT DEFAULT '',
    streak INTEGER DEFAULT 5,
    prefs_json TEXT DEFAULT '{}'
  );

  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL DEFAULT 'Untitled Note',
    folder TEXT NOT NULL DEFAULT 'General',
    content TEXT NOT NULL DEFAULT '',
    tags_json TEXT NOT NULL DEFAULT '[]',
    image_seed TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    course TEXT NOT NULL DEFAULT '',
    due_date TEXT DEFAULT '',
    priority TEXT DEFAULT 'Medium',
    column_name TEXT DEFAULT 'To Do',
    position INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS flashcard_decks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    subject TEXT NOT NULL DEFAULT '',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS flashcards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    deck_id INTEGER NOT NULL REFERENCES flashcard_decks(id) ON DELETE CASCADE,
    front TEXT NOT NULL,
    back TEXT NOT NULL,
    tags_json TEXT DEFAULT '[]',
    interval INTEGER DEFAULT 1,
    ease_factor REAL DEFAULT 2.5,
    due_date TEXT DEFAULT (date('now')),
    review_count INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS study_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL DEFAULT (date('now')),
    hours REAL DEFAULT 1,
    subject TEXT DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL DEFAULT ''
  );
`);

// Seed data if empty
const userCount = (db.prepare('SELECT COUNT(*) as c FROM users').get() as any).c;
if (userCount === 0) {
    db.prepare('INSERT INTO users (id, name, email, streak) VALUES (1, ?, ?, ?)').run('Alex Johnson', 'alex@mindspark.app', 5);
}

const noteCount = (db.prepare('SELECT COUNT(*) as c FROM notes').get() as any).c;
if (noteCount === 0) {
    const insertNote = db.prepare('INSERT INTO notes (title, folder, content, tags_json, image_seed) VALUES (?, ?, ?, ?, ?)');
    insertNote.run('Quantum Mechanics Basics',
        'Physics 101',
        `# Quantum Mechanics Basics\n\nIn solid-state physics, a **phonon** is a quantized mode of vibrations occurring in a rigid crystal lattice. The study of phonon dynamics is crucial for understanding thermal and electrical conductivity in materials.\n\n## Hamiltonian Formulation\n\n\`\`\`\nH = Σ (p_i² / 2m) + 1/2 Σ V(r_i - r_j)\n\`\`\`\n\nThis represents the total energy of the lattice system.\n\n## Dispersion Relations\n\nThe relationship between the frequency of a phonon and its wavevector is known as the dispersion relation.\n\n- Acoustic branch: ω → 0 as k → 0\n- Optical branch (diatomic): ω ≠ 0 as k → 0`,
        JSON.stringify(['#quantum', '#physics']),
        'quantum'
    );
    insertNote.run('Cognitive Psychology Ch. 4', 'Psychology',
        `# Cognitive Psychology Chapter 4\n\n## Memory and Learning\n\nMemory refers to the processes that are used to acquire, store, retain, and later retrieve information.\n\n### Types of Memory\n\n1. **Sensory Memory** – Very brief, automatic\n2. **Short-Term Memory** – Limited capacity (7±2 items)\n3. **Long-Term Memory** – Virtually unlimited capacity\n\n## Encoding Strategies\n\n- Elaborative rehearsal\n- Mnemonics\n- Chunking\n- Spaced repetition`,
        JSON.stringify(['#memory', '#brain']), 'brain');
    insertNote.run('European History: WWII', 'History 201',
        `# European History: World War II\n\n## Causes of WWII\n\nThe war grew out of unresolved issues from WWI, including:\n\n- The Treaty of Versailles\n- The Great Depression's economic impact\n- Rise of fascism in Germany and Italy\n\n## Key Events\n\n1. **1939** – Germany invades Poland; Britain and France declare war\n2. **1940** – Fall of France, Battle of Britain\n3. **1941** – Operation Barbarossa, Pearl Harbor\n4. **1944** – D-Day landings in Normandy\n5. **1945** – Germany surrenders (May), Japan surrenders (September)`,
        JSON.stringify(['#history', '#europe']), 'history');
    insertNote.run('Cellular Biology Notes', 'Biology 101',
        `# Cellular Biology\n\n## Cell Structure\n\nAll living cells share common structural features:\n\n### Prokaryotic vs Eukaryotic\n\n| Feature | Prokaryote | Eukaryote |\n|---------|-----------|----------|\n| Nucleus | No | Yes |\n| Size | 1-10 μm | 10-100 μm |\n| Organelles | Few | Many |\n\n## Organelles\n\n- **Mitochondria** – ATP production (powerhouse of the cell)\n- **Nucleus** – DNA storage and transcription\n- **Ribosomes** – Protein synthesis\n- **Endoplasmic Reticulum** – Protein/lipid transport`,
        JSON.stringify(['#cells', '#biology']), 'biology');
    insertNote.run('Calculus III: Vectors', 'Math 301',
        `# Calculus III: Vector Calculus\n\n## Vectors in 3D Space\n\nA vector **v** = ⟨a, b, c⟩ has magnitude |**v**| = √(a² + b² + c²)\n\n## Dot Product\n\n**u** · **v** = a₁a₂ + b₁b₂ + c₁c₂ = |**u**||**v**|cos(θ)\n\n## Cross Product\n\n**u** × **v** produces a vector perpendicular to both **u** and **v**\n\n## Line Integrals\n\n∫_C F · dr — integrates a vector field along a curve`,
        JSON.stringify(['#math', '#vectors']), 'math');
    insertNote.run('Introduction to AI', 'Computer Science',
        `# Introduction to Artificial Intelligence\n\n## What is AI?\n\nArtificial Intelligence is the simulation of human intelligence processes by machines.\n\n## Machine Learning vs Deep Learning\n\n- **Machine Learning**: Algorithms that improve through experience\n- **Deep Learning**: Neural networks with many layers\n\n## Key Algorithms\n\n1. Linear Regression\n2. Decision Trees\n3. Support Vector Machines\n4. Neural Networks (CNNs, RNNs, Transformers)\n\n## Applications\n\n- Natural Language Processing\n- Computer Vision\n- Robotics\n- Recommendation Systems`,
        JSON.stringify(['#ai', '#ml']), 'ai');
}

const taskCount = (db.prepare('SELECT COUNT(*) as c FROM tasks').get() as any).c;
if (taskCount === 0) {
    const insertTask = db.prepare('INSERT INTO tasks (title, course, due_date, priority, column_name, position) VALUES (?, ?, ?, ?, ?, ?)');
    insertTask.run('Read Chapter 5', 'Biology 101', 'Today', 'High', 'To Do', 0);
    insertTask.run('Draft Essay Outline', 'History 201', 'Tomorrow', 'Medium', 'To Do', 1);
    insertTask.run('Lab Report Analysis', 'Physics 301', 'Friday', 'High', 'In Progress', 0);
    insertTask.run('Peer Review Drafts', 'English 102', 'Next Week', 'Low', 'Review', 0);
    insertTask.run('Midterm Prep', 'Math 202', 'Completed', 'High', 'Done', 0);
}

const deckCount = (db.prepare('SELECT COUNT(*) as c FROM flashcard_decks').get() as any).c;
if (deckCount === 0) {
    const deck1 = db.prepare('INSERT INTO flashcard_decks (title, subject) VALUES (?, ?)').run('Biology 101: Cell Structure', 'Biology');
    const deck2 = db.prepare('INSERT INTO flashcard_decks (title, subject) VALUES (?, ?)').run('Physics 401: Quantum Mechanics', 'Physics');

    const insertCard = db.prepare('INSERT INTO flashcards (deck_id, front, back, tags_json) VALUES (?, ?, ?, ?)');
    insertCard.run(deck1.lastInsertRowid,
        'What is the primary function of the mitochondria?',
        'To generate most of the chemical energy needed to power the cell\'s biochemical reactions (ATP production).',
        JSON.stringify(['Organelles', 'Energy']));
    insertCard.run(deck1.lastInsertRowid,
        'Explain the process of cellular respiration.',
        'A set of metabolic reactions that take place in cells to convert biochemical energy from nutrients into ATP, and then release waste products.',
        JSON.stringify(['Metabolism']));
    insertCard.run(deck1.lastInsertRowid,
        'What is the difference between prokaryotic and eukaryotic cells?',
        'Prokaryotic cells lack a membrane-bound nucleus and organelles. Eukaryotic cells have a nucleus and specialized organelles like mitochondria and the endoplasmic reticulum.',
        JSON.stringify(['Cell Structure']));
    insertCard.run(deck2.lastInsertRowid,
        'What is a phonon?',
        'A quantized mode of vibrations occurring in a rigid crystal lattice, analogous to a photon of light.',
        JSON.stringify(['Quantum', 'Phonons']));
    insertCard.run(deck2.lastInsertRowid,
        'Define the Heisenberg Uncertainty Principle.',
        'It is impossible to simultaneously know the exact position and momentum of a particle. Δx·Δp ≥ ℏ/2',
        JSON.stringify(['Uncertainty', 'Principles']));
}

const sessionCount = (db.prepare('SELECT COUNT(*) as c FROM study_sessions').get() as any).c;
if (sessionCount === 0) {
    const today = new Date();
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const hours = [2, 4, 3, 5, 2, 6, 4];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        db.prepare('INSERT INTO study_sessions (date, hours, subject) VALUES (?, ?, ?)').run(dateStr, hours[6 - i], 'General');
    }
}

export default db;
