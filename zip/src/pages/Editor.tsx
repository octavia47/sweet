import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Settings, Maximize2, MessageSquare, Users, Zap, Search, Plus, ChevronDown, Activity, Database, Network, Sparkles } from 'lucide-react';

export function Editor() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('editor');

  return (
    <div className="h-screen flex flex-col bg-[#0A0A0A] text-gray-300 font-mono overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-gray-800 flex items-center justify-between px-4 shrink-0 bg-[#0F0F0F]">
        <div className="flex items-center gap-4">
          <Link to="/notes" className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="h-4 w-px bg-gray-800"></div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold border border-indigo-500/30">
              QL
            </div>
            <span className="font-semibold text-sm text-gray-200">Quantum Lattice Dynamics</span>
            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 ml-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              LIVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-2 mr-4">
            <img src="https://picsum.photos/seed/user1/32/32" alt="User" className="w-7 h-7 rounded-full border-2 border-[#0A0A0A]" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/user2/32/32" alt="User" className="w-7 h-7 rounded-full border-2 border-[#0A0A0A]" referrerPolicy="no-referrer" />
            <div className="w-7 h-7 rounded-full border-2 border-[#0A0A0A] bg-gray-800 flex items-center justify-center text-[10px] font-bold text-gray-400 z-10">
              +3
            </div>
          </div>
          <button className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
            <MessageSquare className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shadow-[0_0_15px_rgba(79,70,229,0.3)]">
            <Zap className="w-3.5 h-3.5" />
            AI Assist
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Tools */}
        <aside className="w-14 border-r border-gray-800 flex flex-col items-center py-4 gap-4 bg-[#0F0F0F] shrink-0">
          <button className="p-2.5 bg-gray-800 text-white rounded-xl transition-colors relative group">
            <Activity className="w-5 h-5" />
            <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-opacity">
              Editor
            </span>
          </button>
          <button className="p-2.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded-xl transition-colors relative group">
            <Network className="w-5 h-5" />
            <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-opacity">
              Knowledge Graph
            </span>
          </button>
          <button className="p-2.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded-xl transition-colors relative group">
            <Database className="w-5 h-5" />
            <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-opacity">
              Data Sources
            </span>
          </button>
          
          <div className="mt-auto flex flex-col gap-4">
            <button className="p-2.5 text-gray-500 hover:text-white hover:bg-gray-800 rounded-xl transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </aside>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col border-r border-gray-800 bg-[#0A0A0A] relative">
          {/* Editor Toolbar */}
          <div className="h-10 border-b border-gray-800 flex items-center px-4 gap-4 text-xs text-gray-400 bg-[#0F0F0F]/50 backdrop-blur-sm sticky top-0 z-10">
            <button className="hover:text-white flex items-center gap-1">
              Heading 1 <ChevronDown className="w-3 h-3" />
            </button>
            <div className="w-px h-4 bg-gray-800"></div>
            <button className="hover:text-white font-bold">B</button>
            <button className="hover:text-white italic">I</button>
            <button className="hover:text-white underline">U</button>
            <div className="w-px h-4 bg-gray-800"></div>
            <button className="hover:text-white flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block"></span>
              Color
            </button>
          </div>

          {/* Editor Content */}
          <div className="flex-1 overflow-auto p-8 lg:p-12">
            <div className="max-w-3xl mx-auto space-y-6">
              <h1 className="text-4xl font-bold text-white tracking-tight font-sans">Quantum Lattice Dynamics</h1>
              
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-8 font-sans">
                <span>Last edited 2 mins ago by Sarah</span>
                <span>•</span>
                <span className="px-2 py-0.5 bg-gray-800 rounded text-gray-300">Physics 401</span>
              </div>

              <p className="text-gray-300 leading-relaxed text-sm lg:text-base font-sans">
                In solid-state physics, a <span className="text-indigo-400 bg-indigo-500/10 px-1 rounded cursor-pointer hover:bg-indigo-500/20 transition-colors">phonon</span> is a quantized mode of vibrations occurring in a rigid crystal lattice. The study of phonon dynamics is crucial for understanding thermal and electrical conductivity in materials.
              </p>

              <div className="bg-[#141414] border border-gray-800 rounded-xl p-4 my-6 relative group">
                <div className="absolute -left-3 top-4 w-1 h-8 bg-indigo-500 rounded-r opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Hamiltonian Formulation</span>
                  <button className="text-gray-500 hover:text-white"><Share2 className="w-3.5 h-3.5" /></button>
                </div>
                <code className="text-emerald-400 text-sm block font-mono">
                  H = Σ (p_i² / 2m) + 1/2 Σ V(r_i - r_j)
                </code>
                <div className="mt-3 text-xs text-gray-500 flex items-center gap-2">
                  <Zap className="w-3 h-3 text-amber-500" />
                  AI Note: This represents the total energy of the lattice system.
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white mt-8 mb-4 font-sans">Dispersion Relations</h2>
              <p className="text-gray-300 leading-relaxed text-sm lg:text-base font-sans">
                The relationship between the frequency of a phonon and its wavevector is known as the dispersion relation. For a 1D monoatomic lattice, this is given by:
              </p>
              
              <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm lg:text-base font-sans ml-4">
                <li>Acoustic branch: ω → 0 as k → 0</li>
                <li>Optical branch (diatomic): ω ≠ 0 as k → 0</li>
              </ul>
              
              {/* AI Suggestion Block */}
              <div className="mt-8 border border-indigo-500/30 bg-indigo-500/5 rounded-xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none"></div>
                <div className="flex items-start gap-3 relative z-10">
                  <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400 shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-indigo-300 mb-1 font-sans">AI Suggestion: Expand on Optical Phonons</h4>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans mb-3">
                      Would you like me to generate a section explaining how optical phonons interact with electromagnetic radiation (infrared absorption)?
                    </p>
                    <div className="flex gap-2">
                      <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded-lg font-medium transition-colors font-sans">
                        Generate Section
                      </button>
                      <button className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs rounded-lg font-medium transition-colors font-sans border border-gray-700">
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Canvas/Graph */}
        <div className="w-1/3 min-w-[300px] max-w-[500px] bg-[#0F0F0F] flex flex-col relative hidden md:flex">
          <div className="h-10 border-b border-gray-800 flex items-center justify-between px-4 text-xs text-gray-400 shrink-0">
            <span className="font-bold tracking-wider uppercase">Knowledge Graph</span>
            <div className="flex items-center gap-2">
              <button className="hover:text-white"><Maximize2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
          
          <div className="flex-1 relative overflow-hidden bg-[#0A0A0A]">
            {/* Grid Background */}
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.3 }}></div>
            
            {/* Simulated 3D Graph Nodes */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
              {/* Central Node */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-indigo-600/20 border border-indigo-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(79,70,229,0.4)] backdrop-blur-sm pointer-events-auto cursor-pointer hover:scale-110 transition-transform z-20">
                <span className="text-[10px] font-bold text-white text-center leading-tight">Phonon<br/>Dynamics</span>
              </div>
              
              {/* Connected Nodes */}
              <div className="absolute top-[20%] left-[30%] w-12 h-12 bg-emerald-500/20 border border-emerald-500/50 rounded-full flex items-center justify-center backdrop-blur-sm pointer-events-auto cursor-pointer hover:scale-110 transition-transform z-20">
                <span className="text-[8px] font-bold text-emerald-300 text-center">Crystal<br/>Lattice</span>
              </div>
              
              <div className="absolute top-[70%] left-[20%] w-14 h-14 bg-purple-500/20 border border-purple-500/50 rounded-full flex items-center justify-center backdrop-blur-sm pointer-events-auto cursor-pointer hover:scale-110 transition-transform z-20">
                <span className="text-[8px] font-bold text-purple-300 text-center">Thermal<br/>Cond.</span>
              </div>
              
              <div className="absolute top-[40%] left-[75%] w-12 h-12 bg-amber-500/20 border border-amber-500/50 rounded-full flex items-center justify-center backdrop-blur-sm pointer-events-auto cursor-pointer hover:scale-110 transition-transform z-20">
                <span className="text-[8px] font-bold text-amber-300 text-center">Dispersion<br/>Relation</span>
              </div>

              {/* Connecting Lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                <line x1="50%" y1="50%" x2="30%" y2="20%" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 4" />
                <line x1="50%" y1="50%" x2="20%" y2="70%" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.5" />
                <line x1="50%" y1="50%" x2="75%" y2="40%" stroke="#4f46e5" strokeWidth="1" strokeOpacity="0.5" />
                <line x1="30%" y1="20%" x2="75%" y2="40%" stroke="#10b981" strokeWidth="1" strokeOpacity="0.2" />
              </svg>
            </div>

            {/* Floating Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-30">
              <button className="w-8 h-8 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700 transition-colors">
                <span className="text-lg leading-none mb-1">-</span>
              </button>
            </div>
          </div>
          
          {/* Context Panel */}
          <div className="h-1/3 border-t border-gray-800 bg-[#0F0F0F] p-4 overflow-auto">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Context & References</h3>
            <div className="space-y-2">
              <div className="p-3 bg-gray-800/50 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs font-bold text-white">Kittel, Solid State Physics</span>
                  <span className="text-[10px] text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded">Ch. 4</span>
                </div>
                <p className="text-[10px] text-gray-400 line-clamp-2">Reference for 1D monoatomic lattice dispersion derivation and boundary conditions.</p>
              </div>
              <div className="p-3 bg-gray-800/50 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-1">
                  <span className="text-xs font-bold text-white">Lecture 12 Recording</span>
                  <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">Video</span>
                </div>
                <p className="text-[10px] text-gray-400 line-clamp-1">Prof. Smith explaining optical branches.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
