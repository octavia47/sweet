import React, { useState, useEffect, useCallback } from 'react';
import { BrainCircuit, RotateCcw, Settings, Sparkles, CheckCircle2, Clock, Flame, Target, Plus, X, Loader2, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { api, Deck, Flashcard } from '../lib/api';
import { useToast } from '../components/Toast';

export function Flashcards() {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [activeDeckId, setActiveDeckId] = useState<number | null>(null);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, correct: 0 });
  const [aiInsights, setAiInsights] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [showNewDeck, setShowNewDeck] = useState(false);
  const [showNewCard, setShowNewCard] = useState(false);
  const [newDeckTitle, setNewDeckTitle] = useState('');
  const [newDeckSubject, setNewDeckSubject] = useState('');
  const [newCardFront, setNewCardFront] = useState('');
  const [newCardBack, setNewCardBack] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    api.getDecks().then(d => {
      setDecks(d);
      if (d.length > 0) setActiveDeckId(d[0].id);
    }).catch(() => toast('Failed to load decks', 'error'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeDeckId) return;
    api.getCards(activeDeckId).then(c => {
      setCards(c); setCurrentCard(0); setIsFlipped(false); setSessionStats({ reviewed: 0, correct: 0 });
    }).catch(() => toast('Failed to load cards', 'error'));
  }, [activeDeckId]);

  const activeDeck = decks.find(d => d.id === activeDeckId);

  const rateCard = async (rating: number) => {
    if (!cards[currentCard]) return;
    const isCorrect = rating >= 2;
    setSessionStats(s => ({ reviewed: s.reviewed + 1, correct: s.correct + (isCorrect ? 1 : 0) }));
    try {
      await api.updateCard(cards[currentCard].id, { rating });
    } catch { /* silent */ }
    setIsFlipped(false);
    setTimeout(() => {
      if (currentCard < cards.length - 1) setCurrentCard(c => c + 1);
      else toast('Session complete! 🎉');
    }, 300);
  };

  const createDeck = async () => {
    if (!newDeckTitle.trim()) return;
    try {
      const deck = await api.createDeck({ title: newDeckTitle, subject: newDeckSubject });
      setDecks(d => [deck, ...d]);
      setActiveDeckId(deck.id);
      setShowNewDeck(false); setNewDeckTitle(''); setNewDeckSubject('');
      toast('Deck created!');
    } catch { toast('Failed to create deck', 'error'); }
  };

  const createCard = async () => {
    if (!newCardFront.trim() || !newCardBack.trim() || !activeDeckId) return;
    try {
      const card = await api.createCard(activeDeckId, { front: newCardFront, back: newCardBack });
      setCards(c => [...c, card]);
      setShowNewCard(false); setNewCardFront(''); setNewCardBack('');
      toast('Card added!');
    } catch { toast('Failed to add card', 'error'); }
  };

  const getAiInsights = async () => {
    if (!activeDeck) return;
    setAiLoading(true);
    try {
      const accuracy = sessionStats.reviewed > 0 ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100) : 0;
      const { insights } = await api.flashcardInsights(activeDeck.title, { accuracy, reviewed: sessionStats.reviewed }, []);
      setAiInsights(insights);
    } catch { setAiInsights('AI unavailable. Check your GEMINI_API_KEY.'); }
    finally { setAiLoading(false); }
  };

  const accuracy = sessionStats.reviewed > 0 ? Math.round((sessionStats.correct / sessionStats.reviewed) * 100) : 0;

  if (loading) return <div className="h-full flex items-center justify-center"><Loader2 className="w-8 h-8 text-indigo-600 animate-spin" /></div>;

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-indigo-600" />
            {activeDeck?.title || 'Study Mode'}
          </h1>
          <p className="text-gray-500 mt-1">Spaced Repetition Session • {activeDeck?.dueCards ?? 0} cards due</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-xl font-medium">
            <Flame className="w-5 h-5" /> 5 Day Streak
          </div>
          <button onClick={() => setShowNewCard(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" /> Add Card
          </button>
        </div>
      </div>

      {/* Deck Selector */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        {decks.map(d => (
          <button key={d.id} onClick={() => setActiveDeckId(d.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeDeckId === d.id ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            {d.title} ({d.totalCards})
          </button>
        ))}
        <button onClick={() => setShowNewDeck(true)}
          className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium bg-white border border-dashed border-gray-300 text-gray-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> New Deck
        </button>
      </div>

      {/* New Deck Modal */}
      {showNewDeck && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md">
            <h3 className="font-bold text-gray-900 text-lg mb-4">Create New Deck</h3>
            <input value={newDeckTitle} onChange={e => setNewDeckTitle(e.target.value)} placeholder="Deck title (e.g. Biology 101)"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm mb-3 outline-none focus:ring-2 focus:ring-indigo-500" />
            <input value={newDeckSubject} onChange={e => setNewDeckSubject(e.target.value)} placeholder="Subject (e.g. Biology)"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm mb-4 outline-none focus:ring-2 focus:ring-indigo-500" />
            <div className="flex gap-3">
              <button onClick={() => setShowNewDeck(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={createDeck} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium">Create</button>
            </div>
          </div>
        </div>
      )}

      {/* New Card Modal */}
      {showNewCard && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md">
            <h3 className="font-bold text-gray-900 text-lg mb-4">Add Flashcard</h3>
            <div className="mb-3">
              <label className="text-sm font-medium text-gray-700 mb-1 block">Front (Question)</label>
              <textarea value={newCardFront} onChange={e => setNewCardFront(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows={3} />
            </div>
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-1 block">Back (Answer)</label>
              <textarea value={newCardBack} onChange={e => setNewCardBack(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 resize-none" rows={3} />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowNewCard(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={createCard} className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium">Add Card</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        {/* Main Study Area */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center">
          {cards.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 w-full max-w-2xl">
              <BrainCircuit className="w-16 h-16 text-indigo-200 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-xl mb-2">No cards in this deck</h3>
              <p className="text-gray-500 mb-6">Add cards to start studying with spaced repetition!</p>
              <button onClick={() => setShowNewCard(true)} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium">
                <Plus className="w-4 h-4 inline mr-2" /> Add First Card
              </button>
            </div>
          ) : currentCard >= cards.length ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 w-full max-w-2xl">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 text-2xl mb-2">Session Complete! 🎉</h3>
              <p className="text-gray-500 mb-2">Reviewed {sessionStats.reviewed} cards</p>
              <p className="text-emerald-600 font-bold text-xl mb-6">{accuracy}% accuracy</p>
              <button onClick={() => { setCurrentCard(0); setIsFlipped(false); setSessionStats({ reviewed: 0, correct: 0 }); }}
                className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 mx-auto">
                <RotateCcw className="w-4 h-4" /> Study Again
              </button>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="w-full max-w-2xl mb-8">
                <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
                  <span>Progress</span>
                  <span>{currentCard + 1} / {cards.length}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: `${((currentCard + 1) / cards.length) * 100}%` }} />
                </div>
              </div>

              {/* Card */}
              <div className="w-full max-w-2xl perspective-1000">
                <motion.div
                  className="w-full h-80 relative preserve-3d cursor-pointer"
                  onClick={() => setIsFlipped(!isFlipped)}
                  animate={{ rotateX: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
                >
                  <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-gray-200 shadow-xl p-10 flex flex-col justify-center items-center text-center">
                    <div className="absolute top-6 left-6 flex gap-2">
                      {cards[currentCard]?.tags?.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold">{tag}</span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 leading-tight">{cards[currentCard]?.front}</h2>
                    <div className="absolute bottom-6 text-gray-400 text-sm flex items-center gap-2">
                      <RotateCcw className="w-4 h-4" /> Click to flip
                    </div>
                  </div>
                  <div className="absolute inset-0 backface-hidden bg-indigo-600 rounded-3xl shadow-xl p-10 flex flex-col justify-center items-center text-center text-white rotate-x-180">
                    <h2 className="text-xl font-medium leading-relaxed">{cards[currentCard]?.back}</h2>
                  </div>
                </motion.div>
              </div>

              {/* Rating Buttons */}
              <AnimatePresence>
                {isFlipped && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-2xl mt-8 grid grid-cols-4 gap-4">
                    {[
                      { label: 'Again', sub: '< 1m', color: 'bg-red-50 text-red-600 border-red-100', rating: 0 },
                      { label: 'Hard', sub: '6m', color: 'bg-orange-50 text-orange-600 border-orange-100', rating: 1 },
                      { label: 'Good', sub: '10m', color: 'bg-green-50 text-green-600 border-green-100', rating: 2 },
                      { label: 'Easy', sub: '4d', color: 'bg-blue-50 text-blue-600 border-blue-100', rating: 3 },
                    ].map(btn => (
                      <button key={btn.label} onClick={() => rateCard(btn.rating)}
                        className={`py-4 rounded-2xl font-bold hover:opacity-80 transition-opacity border flex flex-col items-center gap-1 ${btn.color}`}>
                        <span>{btn.label}</span>
                        <span className="text-xs font-normal opacity-70">{btn.sub}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6 overflow-y-auto pr-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Session Details</h3>
            <div className="space-y-4">
              {[
                { icon: CheckCircle2, label: 'Cards Reviewed', value: String(sessionStats.reviewed) },
                { icon: Target, label: 'Accuracy', value: `${accuracy}%`, color: accuracy >= 70 ? 'text-green-600' : 'text-red-500' },
                { icon: Clock, label: 'Cards Remaining', value: String(Math.max(0, cards.length - currentCard)) },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-gray-600"><Icon className="w-4 h-4" /><span className="text-sm font-medium">{label}</span></div>
                  <span className={`font-bold ${color || 'text-gray-900'}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-200 opacity-20 rounded-full blur-xl -mr-8 -mt-8" />
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-indigo-900">AI Insights</h3>
            </div>
            {aiInsights ? (
              <p className="text-sm text-indigo-800 leading-relaxed mb-4">{aiInsights}</p>
            ) : (
              <p className="text-sm text-indigo-800 leading-relaxed mb-4">
                Get personalized insights based on your study session performance.
              </p>
            )}
            <button onClick={getAiInsights} disabled={aiLoading}
              className="w-full py-2.5 bg-white text-indigo-600 rounded-xl font-semibold shadow-sm hover:shadow-md transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-50">
              {aiLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Analyzing...</> : <><Sparkles className="w-4 h-4" />Generate Insights</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
