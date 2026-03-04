import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Settings, Maximize2, MessageSquare, Zap, Plus, ChevronDown, Activity, Database, Network, Sparkles, Loader2, X, Copy, Check, BookOpen } from 'lucide-react';
import { api, Note } from '../lib/api';
import { useToast } from '../components/Toast';

export function Editor() {
  const { id } = useParams();
  const [note, setNote] = useState<Note | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(true);
  const [aiPanel, setAiPanel] = useState(false);
  const [aiMode, setAiMode] = useState<'expand' | 'summarize' | 'generate-cards'>('summarize');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [expandSection, setExpandSection] = useState('');
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const { toast } = useToast();

  useEffect(() => {
    if (!id) return;
    api.getNote(id).then(n => {
      setNote(n); setTitle(n.title); setContent(n.content);
    }).catch(() => toast('Failed to load note', 'error'));
  }, [id]);

  const autoSave = useCallback(async (newTitle: string, newContent: string) => {
    if (!id) return;
    setSaving(true); setSaved(false);
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      try {
        await api.updateNote(id, { title: newTitle, content: newContent });
        setSaved(true);
      } catch { toast('Auto-save failed', 'error'); }
      finally { setSaving(false); }
    }, 1500);
  }, [id]);

  const handleTitleChange = (v: string) => { setTitle(v); autoSave(v, content); };
  const handleContentChange = (v: string) => { setContent(v); autoSave(title, v); };

  const runAI = async () => {
    setAiLoading(true); setAiResult('');
    try {
      if (aiMode === 'summarize') {
        const { summary } = await api.summarize(content, title);
        setAiResult(summary);
      } else if (aiMode === 'expand') {
        const { expansion } = await api.expand(content, expandSection || 'the main topic', title);
        setAiResult(expansion);
      } else {
        const { cards } = await api.generateCards(content, title, 5);
        setAiResult(cards.map((c: any, i: number) => `**Card ${i + 1}**\nQ: ${c.front}\nA: ${c.back}`).join('\n\n'));
      }
    } catch (e: any) {
      setAiResult('⚠️ ' + (e.message || 'AI unavailable. Check GEMINI_API_KEY.'));
    } finally { setAiLoading(false); }
  };

  return (
    <div className="h-screen flex flex-col bg-[#0A0A0A] text-gray-300 font-mono overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-gray-800 flex items-center justify-between px-4 shrink-0 bg-[#0F0F0F]">
        <div className="flex items-center gap-4">
          <Link to="/notes" className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="h-4 w-px bg-gray-800" />
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold border border-indigo-500/30">
              {title.charAt(0).toUpperCase() || 'N'}
            </div>
            <input
              value={title}
              onChange={e => handleTitleChange(e.target.value)}
              className="font-semibold text-sm text-gray-200 bg-transparent border-none outline-none"
              placeholder="Note title..."
            />
            <span className={`px-2 py-0.5 rounded text-[10px] ml-2 flex items-center gap-1 ${saving ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
              {saving ? <><Loader2 className="w-3 h-3 animate-spin" />Saving</> : <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />Saved</>}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setAiPanel(!aiPanel)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
            <Zap className="w-3.5 h-3.5" /> AI Assist
          </button>
        </div>
      </header>

      {/* Main */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Tool Icons */}
        <aside className="w-14 border-r border-gray-800 flex flex-col items-center py-4 gap-4 bg-[#0F0F0F] shrink-0">
          {[
            { icon: Activity, label: 'Editor' },
            { icon: Network, label: 'Knowledge Graph' },
            { icon: Database, label: 'Data Sources' },
          ].map(({ icon: Icon, label }) => (
            <button key={label} className="p-2.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded-xl transition-colors relative group">
              <Icon className="w-5 h-5" />
              <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-opacity">{label}</span>
            </button>
          ))}
        </aside>

        {/* Editor Area */}
        <div className={`flex-1 flex flex-col border-r border-gray-800 bg-[#0A0A0A] relative ${aiPanel ? 'w-1/2' : ''}`}>
          {/* Toolbar */}
          <div className="h-10 border-b border-gray-800 flex items-center px-4 gap-4 text-xs text-gray-400 bg-[#0F0F0F]/50">
            <span className="flex items-center gap-1 opacity-50">Heading 1 <ChevronDown className="w-3 h-3" /></span>
            <div className="w-px h-4 bg-gray-800" />
            <button className="hover:text-white font-bold">B</button>
            <button className="hover:text-white italic">I</button>
            <button className="hover:text-white underline">U</button>
            {note?.folder && (
              <>
                <div className="w-px h-4 bg-gray-800" />
                <span className="ml-auto px-2 py-0.5 bg-gray-800 text-gray-400 rounded text-[10px]">{note.folder}</span>
              </>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto p-8 lg:p-12">
            <div className="max-w-3xl mx-auto space-y-6">
              <textarea
                value={content}
                onChange={e => handleContentChange(e.target.value)}
                className="w-full bg-transparent text-gray-300 text-sm lg:text-base font-sans leading-relaxed resize-none outline-none min-h-[60vh]"
                placeholder="Start writing your notes here... (Markdown supported)"
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        {/* AI Assist Panel */}
        {aiPanel && (
          <div className="w-96 bg-[#0F0F0F] flex flex-col border-l border-gray-800">
            <div className="h-10 border-b border-gray-800 flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                <Sparkles className="w-3.5 h-3.5" /> AI ASSIST
              </div>
              <button onClick={() => setAiPanel(false)} className="text-gray-500 hover:text-white"><X className="w-4 h-4" /></button>
            </div>

            <div className="p-4 space-y-4 flex-1 overflow-auto">
              {/* Mode selector */}
              <div className="flex gap-2">
                {(['summarize', 'expand', 'generate-cards'] as const).map(m => (
                  <button key={m} onClick={() => setAiMode(m)}
                    className={`flex-1 py-2 rounded-lg text-[11px] font-semibold capitalize transition-colors ${aiMode === m ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}>
                    {m === 'generate-cards' ? 'Flashcards' : m}
                  </button>
                ))}
              </div>

              {aiMode === 'expand' && (
                <input
                  value={expandSection}
                  onChange={e => setExpandSection(e.target.value)}
                  placeholder="Which section to expand? (e.g. Dispersion Relations)"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-xs text-gray-300 outline-none focus:border-indigo-500"
                />
              )}

              <button onClick={runAI} disabled={aiLoading}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                {aiLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Generating...</> : <><Sparkles className="w-4 h-4" />Generate</>}
              </button>

              {aiResult && (
                <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 relative">
                  <button onClick={() => { navigator.clipboard.writeText(aiResult); toast('Copied!'); }}
                    className="absolute top-3 right-3 text-gray-500 hover:text-white p-1">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <p className="text-xs text-gray-400 font-bold mb-2 uppercase tracking-wider">Result</p>
                  <div className="text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">{aiResult}</div>
                </div>
              )}

              <div className="border-t border-gray-800 pt-4">
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-3">Context & References</p>
                <div className="space-y-2">
                  <div className="p-3 bg-gray-800/50 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-1">
                      <span className="text-xs font-bold text-white">Note Content</span>
                      <span className="text-[10px] text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded">{content.length} chars</span>
                    </div>
                    <p className="text-[10px] text-gray-400 line-clamp-2">{content.slice(0, 80)}...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Right: Knowledge Graph (when AI panel closed) */}
        {!aiPanel && (
          <div className="w-1/3 min-w-[280px] max-w-[420px] bg-[#0F0F0F] flex flex-col hidden md:flex">
            <div className="h-10 border-b border-gray-800 flex items-center justify-between px-4 text-xs text-gray-400 shrink-0">
              <span className="font-bold tracking-wider uppercase">Knowledge Graph</span>
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 relative overflow-hidden bg-[#0A0A0A]">
              <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.3 }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-indigo-600/20 border border-indigo-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(79,70,229,0.4)] backdrop-blur-sm pointer-events-auto cursor-pointer hover:scale-110 transition-transform z-20">
                  <span className="text-[9px] font-bold text-white text-center leading-tight">{title.split(' ').slice(0, 2).join('\n') || 'Note'}</span>
                </div>
                {['Concepts', 'Topics', 'References'].map((label, i) => {
                  const positions = [{ top: '20%', left: '25%' }, { top: '70%', left: '20%' }, { top: '35%', left: '72%' }];
                  const colors = ['emerald', 'purple', 'amber'];
                  const p = positions[i], c = colors[i];
                  return (
                    <div key={label} className={`absolute w-12 h-12 bg-${c}-500/20 border border-${c}-500/50 rounded-full flex items-center justify-center backdrop-blur-sm pointer-events-auto cursor-pointer hover:scale-110 transition-transform z-20`} style={p}>
                      <span className={`text-[8px] font-bold text-${c}-300 text-center`}>{label}</span>
                    </div>
                  );
                })}
                <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                  <line x1="50%" y1="50%" x2="25%" y2="20%" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 4" />
                  <line x1="50%" y1="50%" x2="20%" y2="70%" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.5" />
                  <line x1="50%" y1="50%" x2="72%" y2="35%" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.5" />
                </svg>
              </div>
              <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-30">
                <button className="w-8 h-8 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="h-1/3 border-t border-gray-800 p-4 overflow-auto">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Context & References</h3>
              <div className="space-y-2">
                {note?.tags?.map((tag, i) => (
                  <div key={i} className="p-3 bg-gray-800/50 border border-gray-800 rounded-lg hover:border-gray-700 cursor-pointer">
                    <span className="text-xs font-bold text-white">{tag}</span>
                    <p className="text-[10px] text-gray-400 mt-1">Related tag for this note</p>
                  </div>
                ))}
                {(!note?.tags || note.tags.length === 0) && (
                  <p className="text-[10px] text-gray-500">No tags yet. Add tags to see connections.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
