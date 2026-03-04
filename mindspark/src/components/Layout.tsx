import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, BrainCircuit, CheckSquare, Settings, LogOut, Bell, Search, X } from 'lucide-react';
import { api, Note, Task } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const [searchQ, setSearchQ] = useState('');
  const [searchResults, setSearchResults] = useState<{ notes: Note[]; tasks: Task[] } | null>(null);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const userName = user?.name ?? 'User';
  const userEmail = user?.email ?? '';

  useEffect(() => {
    if (!searchQ.trim()) { setSearchResults(null); return; }
    const t = setTimeout(async () => {
      setSearching(true);
      try {
        const [notes, tasks] = await Promise.all([
          api.getNotes({ q: searchQ }),
          api.getTasks(searchQ),
        ]);
        setSearchResults({ notes: notes.slice(0, 4), tasks: tasks.slice(0, 3) });
      } catch { /* ignore */ }
      setSearching(false);
    }, 300);
    return () => clearTimeout(t);
  }, [searchQ]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchResults(null);
        setSearchQ('');
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FileText, label: 'My Notes', path: '/notes' },
    { icon: BrainCircuit, label: 'Study Mode', path: '/flashcards' },
    { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">M</div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">MindSpark</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                  ? 'bg-indigo-50 text-indigo-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-4 py-3 mb-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{userName}</p>
              <p className="text-xs text-gray-400 truncate">{userEmail || 'Student'}</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="flex items-center gap-3 px-4 py-2.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl w-full transition-colors text-sm">
            <LogOut className="w-4 h-4" /><span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="relative flex-1 max-w-md" ref={searchRef}>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="Search notes, tasks or ask AI..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border-none rounded-full focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm outline-none"
            />
            {searchQ && (
              <button onClick={() => { setSearchQ(''); setSearchResults(null); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Search Results Dropdown */}
            {searchResults && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                {searchResults.notes.length === 0 && searchResults.tasks.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-6">No results found</p>
                ) : (
                  <>
                    {searchResults.notes.length > 0 && (
                      <div className="p-2">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 py-1">Notes</p>
                        {searchResults.notes.map(n => (
                          <button key={n.id} onClick={() => { navigate(`/notes/${n.id}`); setSearchQ(''); setSearchResults(null); }}
                            className="w-full text-left px-3 py-2.5 hover:bg-indigo-50 rounded-xl flex items-center gap-3 transition-colors">
                            <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{n.title}</p>
                              <p className="text-xs text-gray-400 truncate">{n.folder}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                    {searchResults.tasks.length > 0 && (
                      <div className="p-2 border-t border-gray-50">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 py-1">Tasks</p>
                        {searchResults.tasks.map(t => (
                          <button key={t.id} onClick={() => { navigate('/tasks'); setSearchQ(''); setSearchResults(null); }}
                            className="w-full text-left px-3 py-2.5 hover:bg-indigo-50 rounded-xl flex items-center gap-3 transition-colors">
                            <CheckSquare className="w-4 h-4 text-purple-500 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{t.title}</p>
                              <p className="text-xs text-gray-400">{t.course} • {t.column_name}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-sm text-xs font-bold">
              {userName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto bg-[#FAFAFA]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
