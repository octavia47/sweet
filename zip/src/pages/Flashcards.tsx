import React, { useState } from 'react';
import { BrainCircuit, RotateCcw, ChevronRight, ChevronLeft, Settings, Sparkles, CheckCircle2, Clock, Flame, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Flashcards() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);

  const cards = [
    {
      front: "What is the primary function of the mitochondria?",
      back: "To generate most of the chemical energy needed to power the cell's biochemical reactions (ATP production).",
      tags: ["Organelles", "Energy"]
    },
    {
      front: "Explain the process of cellular respiration.",
      back: "A set of metabolic reactions and processes that take place in the cells of organisms to convert biochemical energy from nutrients into ATP, and then release waste products.",
      tags: ["Metabolism"]
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-indigo-600" />
            Biology 101: Cell Structure
          </h1>
          <p className="text-gray-500 mt-1">Spaced Repetition Session • 15 cards remaining</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-xl font-medium">
            <Flame className="w-5 h-5" />
            5 Day Streak
          </div>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        {/* Main Study Area */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center">
          {/* Progress Bar */}
          <div className="w-full max-w-2xl mb-8">
            <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
              <span>Progress</span>
              <span>{currentCard + 1} / {cards.length}</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                style={{ width: `${((currentCard + 1) / cards.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Flashcard */}
          <div className="w-full max-w-2xl perspective-1000">
            <motion.div
              className="w-full h-96 relative preserve-3d cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
              animate={{ rotateX: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-gray-200 shadow-xl p-10 flex flex-col justify-center items-center text-center">
                <div className="absolute top-6 left-6 flex gap-2">
                  {cards[currentCard].tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                  {cards[currentCard].front}
                </h2>
                <div className="absolute bottom-6 text-gray-400 text-sm flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Click to flip
                </div>
              </div>

              {/* Back */}
              <div className="absolute inset-0 backface-hidden bg-indigo-600 rounded-3xl shadow-xl p-10 flex flex-col justify-center items-center text-center text-white rotate-x-180">
                <h2 className="text-2xl font-medium leading-relaxed">
                  {cards[currentCard].back}
                </h2>
              </div>
            </motion.div>
          </div>

          {/* Controls */}
          <AnimatePresence>
            {isFlipped && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl mt-8 grid grid-cols-4 gap-4"
              >
                <button className="py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-colors border border-red-100 flex flex-col items-center gap-1">
                  <span>Again</span>
                  <span className="text-xs font-normal opacity-70">&lt; 1m</span>
                </button>
                <button className="py-4 bg-orange-50 text-orange-600 rounded-2xl font-bold hover:bg-orange-100 transition-colors border border-orange-100 flex flex-col items-center gap-1">
                  <span>Hard</span>
                  <span className="text-xs font-normal opacity-70">6m</span>
                </button>
                <button className="py-4 bg-green-50 text-green-600 rounded-2xl font-bold hover:bg-green-100 transition-colors border border-green-100 flex flex-col items-center gap-1">
                  <span>Good</span>
                  <span className="text-xs font-normal opacity-70">10m</span>
                </button>
                <button className="py-4 bg-blue-50 text-blue-600 rounded-2xl font-bold hover:bg-blue-100 transition-colors border border-blue-100 flex flex-col items-center gap-1">
                  <span>Easy</span>
                  <span className="text-xs font-normal opacity-70">4d</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6 overflow-y-auto pr-2">
          {/* Session Stats */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Session Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-medium">Time Spent</span>
                </div>
                <span className="font-bold text-gray-900">12:45</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-gray-600">
                  <Target className="w-4 h-4" />
                  <span className="text-sm font-medium">Accuracy</span>
                </div>
                <span className="font-bold text-green-600">85%</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-gray-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Cards Mastered</span>
                </div>
                <span className="font-bold text-gray-900">42 / 50</span>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-200 opacity-20 rounded-full blur-xl -mr-8 -mt-8"></div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-indigo-900">AI Insights</h3>
            </div>
            <p className="text-sm text-indigo-800 leading-relaxed mb-4">
              You're struggling with questions related to <strong>cellular respiration</strong>. Would you like me to generate a simplified visual summary of this topic?
            </p>
            <button className="w-full py-2.5 bg-white text-indigo-600 rounded-xl font-semibold shadow-sm hover:shadow-md transition-all text-sm">
              Generate Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
