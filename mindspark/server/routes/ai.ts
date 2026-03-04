import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';

const router = Router();

function getAI() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) throw new Error('GEMINI_API_KEY not set');
    return new GoogleGenAI({ apiKey: key });
}

async function generate(prompt: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
    });
    return response.text ?? '';
}

// POST /api/ai/study-plan
router.post('/study-plan', async (req, res) => {
    try {
        const { notes, tasks, hoursThisWeek, streak } = req.body;
        const prompt = `You are an AI study advisor for a student app called MindSpark. Based on the following data, generate a concise, actionable 7-day study plan (as a JSON array of {day, task, duration, tip} objects):
- Notes created this week: ${notes}
- Pending tasks: ${tasks}
- Study hours this week: ${hoursThisWeek}h
- Current streak: ${streak} days
Keep each day's plan brief and encouraging. Return ONLY a JSON array, no markdown.`;

        const text = await generate(prompt);
        let plan;
        try {
            const clean = text.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
            plan = JSON.parse(clean);
        } catch {
            plan = [{ day: 'Today', task: 'Review your notes and prioritize tasks', duration: '1h', tip: text.slice(0, 200) }];
        }
        res.json({ plan });
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }
});

// POST /api/ai/summarize
router.post('/summarize', async (req, res) => {
    try {
        const { content, title } = req.body;
        const prompt = `Summarize the following study note titled "${title}" in 3-5 concise bullet points. Be specific and focus on key concepts:\n\n${content?.slice(0, 3000)}`;
        const summary = await generate(prompt);
        res.json({ summary });
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }
});

// POST /api/ai/expand
router.post('/expand', async (req, res) => {
    try {
        const { content, section, title } = req.body;
        const prompt = `You are helping a student expand their study notes. The note is titled "${title}". 
Current content:\n${content?.slice(0, 2000)}\n\nExpand on this section: "${section}"\nWrite 2-3 well-structured paragraphs with clear explanations and examples. Use markdown formatting.`;
        const expansion = await generate(prompt);
        res.json({ expansion });
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }
});

// POST /api/ai/flashcard-insights
router.post('/flashcard-insights', async (req, res) => {
    try {
        const { deck, sessionStats, weakCards } = req.body;
        const prompt = `You are analyzing a student's flashcard study session for the deck "${deck}". 
Session data: accuracy ${sessionStats?.accuracy ?? 0}%, cards reviewed: ${sessionStats?.reviewed ?? 0}.
Weak areas: ${weakCards?.join(', ') ?? 'unknown'}.
Provide 2-3 specific, actionable study tips to improve performance. Keep it encouraging and concise.`;
        const insights = await generate(prompt);
        res.json({ insights });
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }
});

// POST /api/ai/generate-cards
router.post('/generate-cards', async (req, res) => {
    try {
        const { content, title, count = 5 } = req.body;
        const prompt = `Generate exactly ${count} flashcards from this study note titled "${title}". 
Return ONLY a JSON array of {front: string, back: string, tags: string[]} objects. No markdown, no explanation.
Content:\n${content?.slice(0, 3000)}`;

        const text = await generate(prompt);
        let cards;
        try {
            const clean = text.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
            cards = JSON.parse(clean);
        } catch {
            cards = [];
        }
        res.json({ cards });
    } catch (e: any) {
        res.status(500).json({ error: e.message });
    }
});

export default router;
