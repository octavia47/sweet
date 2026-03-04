// Typed API client for MindSpark backend

const BASE = '/api';

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
        method,
        headers: body ? { 'Content-Type': 'application/json' } : {},
        body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || `Request failed: ${res.status}`);
    }
    return res.json();
}

const get = <T>(path: string) => request<T>('GET', path);
const post = <T>(path: string, body: unknown) => request<T>('POST', path, body);
const put = <T>(path: string, body: unknown) => request<T>('PUT', path, body);
const del = <T>(path: string) => request<T>('DELETE', path);

// ---- Types ----
export interface Note {
    id: number; title: string; folder: string; content: string;
    tags: string[]; image_seed: string; created_at: string; updated_at: string;
}
export interface Task {
    id: number; title: string; course: string; due_date: string;
    priority: string; column_name: string; position: number; created_at: string;
}
export interface Deck {
    id: number; title: string; subject: string; created_at: string;
    totalCards: number; dueCards: number;
}
export interface Flashcard {
    id: number; deck_id: number; front: string; back: string;
    tags: string[]; interval: number; ease_factor: number; due_date: string; review_count: number;
}
export interface Stats {
    totalNotes: number; totalTasks: number; doneTasks: number;
    hoursThisWeek: number; masteryPct: number; streak: number; userName: string; aiInsights: number;
}
export interface ActivityPoint { name: string; date: string; hours: number; }

// ---- API calls ----
export const api = {
    // Notes
    getNotes: (params?: { folder?: string; q?: string }) => {
        const qs = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
        return get<Note[]>(`/notes${qs}`);
    },
    getNote: (id: number | string) => get<Note>(`/notes/${id}`),
    createNote: (data: Partial<Note>) => post<Note>('/notes', data),
    updateNote: (id: number | string, data: Partial<Note>) => put<Note>(`/notes/${id}`, data),
    deleteNote: (id: number | string) => del<{ success: boolean }>(`/notes/${id}`),

    // Tasks
    getTasks: (q?: string) => get<Task[]>(`/tasks${q ? `?q=${encodeURIComponent(q)}` : ''}`),
    createTask: (data: Partial<Task>) => post<Task>('/tasks', data),
    updateTask: (id: number | string, data: Partial<Task>) => put<Task>(`/tasks/${id}`, data),
    deleteTask: (id: number | string) => del<{ success: boolean }>(`/tasks/${id}`),

    // Flashcards
    getDecks: () => get<Deck[]>('/decks'),
    createDeck: (data: { title: string; subject?: string }) => post<Deck>('/decks', data),
    deleteDeck: (id: number | string) => del<{ success: boolean }>(`/decks/${id}`),
    getCards: (deckId: number | string) => get<Flashcard[]>(`/decks/${deckId}/cards`),
    createCard: (deckId: number | string, data: { front: string; back: string; tags?: string[] }) =>
        post<Flashcard>(`/decks/${deckId}/cards`, data),
    updateCard: (id: number | string, data: Partial<Flashcard> & { rating?: number }) =>
        put<Flashcard>(`/decks/cards/${id}`, data),
    deleteCard: (id: number | string) => del<{ success: boolean }>(`/decks/cards/${id}`),

    // Activity
    getActivity: () => get<ActivityPoint[]>('/activity'),
    logActivity: (hours: number, subject?: string) => post('/activity', { hours, subject }),

    // Stats
    getStats: () => get<Stats>('/stats'),

    // Settings
    getSettings: () => get<{ user: any; settings: Record<string, string> }>('/settings'),
    updateSettings: (data: { user?: any; settings?: Record<string, string> }) => put('/settings', data),

    // AI
    generateStudyPlan: (data: { notes: number; tasks: number; hoursThisWeek: number; streak: number }) =>
        post<{ plan: Array<{ day: string; task: string; duration: string; tip: string }> }>('/ai/study-plan', data),
    summarize: (content: string, title: string) => post<{ summary: string }>('/ai/summarize', { content, title }),
    expand: (content: string, section: string, title: string) =>
        post<{ expansion: string }>('/ai/expand', { content, section, title }),
    flashcardInsights: (deck: string, sessionStats: any, weakCards: string[]) =>
        post<{ insights: string }>('/ai/flashcard-insights', { deck, sessionStats, weakCards }),
    generateCards: (content: string, title: string, count?: number) =>
        post<{ cards: Array<{ front: string; back: string; tags: string[] }> }>('/ai/generate-cards', { content, title, count }),
};
