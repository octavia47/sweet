import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Plus, MoreVertical, Folder, Clock, Tag, Loader2, X, Trash2, FileText } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { api, Note } from '../lib/api';
import { useToast } from '../components/Toast';

const FOLDER_COLORS: Record<string, string> = {
  'Physics 101': 'bg-blue-100 text-blue-700',
  'Psychology': 'bg-purple-100 text-purple-700',
  'History 201': 'bg-amber-100 text-amber-700',
  'Biology 101': 'bg-emerald-100 text-emerald-700',
  'Math 301': 'bg-rose-100 text-rose-700',
  'Computer Science': 'bg-indigo-100 text-indigo-700',
  'General': 'bg-gray-100 text-gray-700',
};

const IMG_SEEDS: Record<string, string> = {
  'Physics 101': 'quantum', 'Psychology': 'brain', 'History 201': 'history',
  'Biology 101': 'biology', 'Math 301': 'math', 'Computer Science': 'ai',
};

export function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFolder, setActiveFolder] = useState('All Notes');
  const [searchQ, setSearchQ] = useState('');
  const [menuId, setMenuId] = useState<number | null>(null);
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();

  const loadNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (activeFolder !== 'All Notes') params.folder = activeFolder;
      if (searchQ) params.q = searchQ;
      setNotes(await api.getNotes(params));
    } catch { toast('Failed to load notes', 'error'); }
    finally { setLoading(false); }
  }, [activeFolder, searchQ]);

  useEffect(() => { loadNotes(); }, [loadNotes]);

  const createNote = async () => {
    try {
      const note = await api.createNote({
        title: 'Untitled Note',
        folder: activeFolder !== 'All Notes' ? activeFolder : 'General',
        content: '# Untitled Note\n\nStart writing here...',
        tags: [],
      });
      navigate(`/notes/${note.id}`);
    } catch { toast('Failed to create note', 'error'); }
  };

  const deleteNote = async (id: number) => {
    try {
      await api.deleteNote(id);
      setNotes(n => n.filter(x => x.id !== id));
      setMenuId(null);
      toast('Note deleted');
    } catch { toast('Failed to delete note', 'error'); }
  };

  // Collect all folders from notes
  const folders = ['All Notes', ...Array.from(new Set(notes.map(n => n.folder).filter(Boolean)))];

  const formatDate = (d: string) => {
    const diff = Date.now() - new Date(d).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours} hours ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
    return new Date(d).toLocaleDateString();
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Visual Notes Library</h1>
          <p className="text-gray-500 mt-1">Organize and review your learning materials.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="Search notes..." className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm outline-none" />
            {searchQ && <button onClick={() => setSearchQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"><X className="w-4 h-4" /></button>}
          </div>
          <button onClick={createNote} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2">
            <Plus className="w-5 h-5" /><span className="hidden sm:inline">New Note</span>
          </button>
        </div>
      </div>

      {/* Folder Filter */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6">
        {folders.map((folder, i) => (
          <button key={i} onClick={() => setActiveFolder(folder)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeFolder === folder ? 'bg-gray-900 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            {folder}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-indigo-600 animate-spin" /></div>
      ) : notes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-indigo-400" />
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-2">No notes found</h3>
          <p className="text-gray-500 mb-6">Create your first note to get started!</p>
          <button onClick={createNote} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium">
            <Plus className="w-4 h-4 inline mr-2" />Create Note
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {notes.map((note) => (
            <div key={note.id} className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
              {/* Image */}
              <Link to={`/notes/${note.id}`}>
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100">
                  <img
                    src={`https://picsum.photos/seed/${note.image_seed || note.folder}/400/250?blur=2`}
                    alt={note.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button className="bg-white/20 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors w-full text-center">
                      Open Note
                    </button>
                  </div>
                </div>
              </Link>

              {/* Menu button */}
              <div className="absolute top-3 right-3 z-10">
                <button onClick={(e) => { e.stopPropagation(); setMenuId(menuId === note.id ? null : note.id); }}
                  className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-indigo-600 transition-colors shadow-sm">
                  <MoreVertical className="w-4 h-4" />
                </button>
                {menuId === note.id && (
                  <div className="absolute top-full right-0 mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20">
                    <Link to={`/notes/${note.id}`} className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setMenuId(null)}>
                      Open
                    </Link>
                    <button onClick={() => deleteNote(note.id)} className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full">
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                )}
              </div>

              {/* Content */}
              <Link to={`/notes/${note.id}`}>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`text-xs px-2.5 py-1 rounded-md font-medium flex items-center gap-1.5 ${FOLDER_COLORS[note.folder] || 'bg-gray-100 text-gray-700'}`}>
                      <Folder className="w-3 h-3" />{note.folder}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{note.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{formatDate(note.updated_at)}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {note.tags?.slice(0, 3).map((tag, i) => (
                      <span key={i} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md flex items-center gap-1">
                        <Tag className="w-3 h-3" />{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Click outside to close menu */}
      {menuId && <div className="fixed inset-0 z-10" onClick={() => setMenuId(null)} />}
    </div>
  );
}

