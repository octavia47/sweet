import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Sparkles, CheckSquare, FileText, ArrowRight, Star, Zap, Shield, Clock, BarChart3, Users, ChevronDown } from 'lucide-react';

const FEATURES = [
    { icon: FileText, title: 'Smart Notes', desc: 'Write, organize, and link notes with a beautiful editor. AI can summarize or expand any section instantly.', color: 'bg-blue-500' },
    { icon: BrainCircuit, title: 'Spaced Repetition', desc: 'Flashcards powered by the SM-2 algorithm ensure you remember what you study, long-term.', color: 'bg-purple-500' },
    { icon: CheckSquare, title: 'Study Planner', desc: 'Kanban-style task board to track assignments, deadlines, and study sessions across all subjects.', color: 'bg-emerald-500' },
    { icon: Sparkles, title: 'Gemini AI', desc: 'Generate study plans, get insights on your progress, create flashcards from notes, and expand ideas.', color: 'bg-amber-500' },
    { icon: BarChart3, title: 'Progress Analytics', desc: 'Weekly activity charts and mastery percentages show exactly how your learning is progressing.', color: 'bg-rose-500' },
    { icon: Shield, title: 'Secure & Private', desc: 'Your notes and data are stored locally on your own machine. No cloud, no tracking.', color: 'bg-indigo-500' },
];

const TESTIMONIALS = [
    { name: 'Sarah K.', role: 'Med Student', text: 'The spaced repetition flashcards are a game changer. I went from struggling to acing anatomy exams.', rating: 5 },
    { name: 'James R.', role: 'CS Undergrad', text: 'The AI assistant summarizes my lecture notes in seconds. I use MindSpark every single day.', rating: 5 },
    { name: 'Priya M.', role: 'Law Student', text: 'The Kanban task board keeps my assignments organized across 6 courses. Absolute lifesaver.', rating: 5 },
];

const STATS = [
    { value: '50K+', label: 'Students' },
    { value: '2M+', label: 'Notes Created' },
    { value: '98%', label: 'Satisfaction' },
    { value: '4.9★', label: 'Rating' },
];

export function LandingPage() {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const onScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="min-h-screen bg-[#0A0A0F] text-white overflow-x-hidden">
            {/* Nav */}
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-[#0A0A0F]/90 backdrop-blur-xl border-b border-white/10' : ''}`}>
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <BrainCircuit className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white">MindSpark</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="text-sm text-gray-300 hover:text-white transition-colors px-4 py-2">Sign In</Link>
                        <Link to="/signup" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative pt-32 pb-24 px-6 overflow-hidden">
                {/* Background blobs */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
                    <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px]" />
                    {/* Grid lines */}
                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
                </div>

                <div className="relative max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-500/20 text-indigo-300 text-sm px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                        <Sparkles className="w-3.5 h-3.5" /> Powered by Gemini 2.0 Flash AI
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 tracking-tight">
                        Study Smarter
                        <br />
                        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Not Harder
                        </span>
                    </h1>

                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                        MindSpark combines AI-powered note-taking, spaced repetition flashcards,
                        and smart task planning into one beautiful study companion.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link to="/signup" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-2xl transition-all hover:shadow-[0_0_30px_rgba(79,70,229,0.6)] flex items-center gap-2 text-lg">
                            Start for Free <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link to="/login" className="border border-white/20 hover:border-white/40 text-gray-300 hover:text-white font-medium px-8 py-4 rounded-2xl transition-all backdrop-blur-sm text-lg">
                            Sign In
                        </Link>
                    </div>

                    <p className="text-xs text-gray-500 mt-4">No credit card required • Free forever for students</p>
                </div>

                {/* App Preview */}
                <div className="relative max-w-5xl mx-auto mt-20">
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(79,70,229,0.2)]">
                        <div className="bg-[#111] border-b border-white/10 h-8 flex items-center px-4 gap-1.5">
                            <div className="w-3 h-3 rounded-full bg-red-500/70" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                            <div className="w-3 h-3 rounded-full bg-green-500/70" />
                            <div className="mx-auto w-48 h-5 bg-white/5 rounded-md" />
                        </div>
                        <div className="bg-gradient-to-br from-[#111] to-[#0d0d18] p-8 flex items-start gap-6 min-h-[360px]">
                            {/* Sidebar preview */}
                            <div className="w-48 shrink-0 space-y-3">
                                <div className="h-6 w-24 bg-indigo-600/30 rounded-lg" />
                                {['Dashboard', 'My Notes', 'Study Mode', 'Tasks', 'Settings'].map((item, i) => (
                                    <div key={item} className={`h-9 rounded-xl flex items-center px-3 gap-2 ${i === 0 ? 'bg-indigo-600/20 border border-indigo-500/20' : 'bg-white/5'}`}>
                                        <div className={`w-4 h-4 rounded ${i === 0 ? 'bg-indigo-500/50' : 'bg-white/10'}`} />
                                        <div className={`h-2.5 rounded ${i === 0 ? 'bg-indigo-300/50 w-20' : 'bg-white/20 w-16'}`} />
                                    </div>
                                ))}
                            </div>
                            {/* Main content preview */}
                            <div className="flex-1 space-y-4">
                                <div className="h-10 w-56 bg-white/5 rounded-xl" />
                                <div className="grid grid-cols-4 gap-3">
                                    {['bg-blue-500/20', 'bg-purple-500/20', 'bg-emerald-500/20', 'bg-amber-500/20'].map((c, i) => (
                                        <div key={i} className={`h-20 rounded-xl ${c} border border-white/10 flex flex-col justify-end p-3 gap-1`}>
                                            <div className="h-3 w-8 bg-white/30 rounded" />
                                            <div className="h-2 w-12 bg-white/20 rounded" />
                                        </div>
                                    ))}
                                </div>
                                <div className="h-40 rounded-xl bg-white/5 border border-white/10 p-4 flex items-end">
                                    {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                        <div key={i} className="flex-1 flex items-end justify-center px-0.5">
                                            <div className="w-full rounded-t" style={{ height: `${h}%`, background: 'linear-gradient(to top, rgba(99,102,241,0.7), rgba(99,102,241,0.2))' }} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Glow under preview */}
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-indigo-600/20 blur-3xl rounded-full" />
                </div>

                {/* Scroll indicator */}
                <div className="mt-20 flex justify-center animate-bounce">
                    <ChevronDown className="w-6 h-6 text-gray-600" />
                </div>
            </section>

            {/* Stats bar */}
            <section className="border-y border-white/10 bg-white/5 backdrop-blur-sm py-10">
                <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">
                    {STATS.map(s => (
                        <div key={s.label} className="text-center">
                            <div className="text-3xl font-black text-white mb-1">{s.value}</div>
                            <div className="text-sm text-gray-400">{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-28 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black mb-4">Everything you need to excel</h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Six powerful tools, one seamless experience — designed for students who take their learning seriously.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {FEATURES.map(f => (
                            <div key={f.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 hover:border-white/20 transition-all group">
                                <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <f.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Highlight */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
                </div>
                <div className="relative max-w-5xl mx-auto">
                    <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 text-xs px-3 py-1.5 rounded-full mb-6">
                                <Zap className="w-3 h-3" /> GEMINI AI ASSISTANT
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
                                Your personal AI tutor, available 24/7
                            </h2>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                Generate a personalized weekly study plan, summarize dense lecture notes, expand on concepts you don't understand, and create flashcard decks automatically — all powered by Google Gemini.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {['Generate 7-day study plans', 'Summarize & expand notes', 'Auto-create flashcard decks', 'Analyze your learning sessions'].map(item => (
                                    <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                                        <div className="w-5 h-5 rounded-full bg-indigo-500/30 border border-indigo-400/50 flex items-center justify-center shrink-0">
                                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/signup" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl transition-all">
                                Try for Free <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="flex-1 max-w-sm w-full">
                            <div className="bg-[#111]/80 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
                                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                                    <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center"><Sparkles className="w-4 h-4 text-white" /></div>
                                    <span className="text-sm font-semibold">AI Study Planner</span>
                                    <span className="ml-auto text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Live</span>
                                </div>
                                {['Monday: Quantum Mechanics — 2h review', 'Tuesday: Flashcard session — Physics', 'Wednesday: Write lab report outline', 'Thursday: Peer study session — Biology', 'Friday: Practice problems — Math 301'].map((item, i) => (
                                    <div key={i} className="flex items-start gap-2 py-2.5 border-b border-white/5">
                                        <div className="w-5 h-5 rounded bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                                            <span className="text-[10px] font-bold text-indigo-400">{i + 1}</span>
                                        </div>
                                        <p className="text-xs text-gray-300">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section id="testimonials" className="py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-black mb-3">Students love MindSpark</h2>
                        <p className="text-gray-400">Join thousands of students already studying smarter</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {TESTIMONIALS.map(t => (
                            <div key={t.name} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
                                <div className="flex mb-4">
                                    {Array(t.rating).fill(0).map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                                </div>
                                <p className="text-sm text-gray-300 leading-relaxed mb-5">"{t.text}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-bold">
                                        {t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-white">{t.name}</div>
                                        <div className="text-xs text-gray-500">{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-indigo-500/20 rounded-3xl p-16 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
                        <div className="relative">
                            <h2 className="text-4xl md:text-5xl font-black mb-4">Ready to spark your mind?</h2>
                            <p className="text-gray-400 mb-8 text-lg">Create your free account in under 30 seconds.</p>
                            <Link to="/signup" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-10 py-4 rounded-2xl transition-all text-lg hover:shadow-[0_0_40px_rgba(79,70,229,0.5)]">
                                Get Started — It's Free <ArrowRight className="w-5 h-5" />
                            </Link>
                            <div className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-500">
                                <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Private & Local</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Ready in 30s</span>
                                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> No credit card</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 py-10 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center"><BrainCircuit className="w-4 h-4" /></div>
                        <span className="font-bold text-white">MindSpark</span>
                    </div>
                    <p className="text-sm text-gray-600">© 2026 MindSpark. Built with ❤️ for students.</p>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
