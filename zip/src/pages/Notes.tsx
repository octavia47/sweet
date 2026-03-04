import React from 'react';
import { Search, Filter, Plus, MoreVertical, Folder, Clock, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const notes = [
  {
    id: 1,
    title: 'Quantum Mechanics Basics',
    folder: 'Physics 101',
    date: '2 hours ago',
    tags: ['#quantum', '#physics'],
    image: 'https://picsum.photos/seed/quantum/400/250?blur=2',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    id: 2,
    title: 'Cognitive Psychology Ch. 4',
    folder: 'Psychology',
    date: 'Yesterday',
    tags: ['#memory', '#brain'],
    image: 'https://picsum.photos/seed/brain/400/250?blur=2',
    color: 'bg-purple-100 text-purple-700'
  },
  {
    id: 3,
    title: 'European History: WWII',
    folder: 'History 201',
    date: '3 days ago',
    tags: ['#history', '#europe'],
    image: 'https://picsum.photos/seed/history/400/250?blur=2',
    color: 'bg-amber-100 text-amber-700'
  },
  {
    id: 4,
    title: 'Cellular Biology Notes',
    folder: 'Biology 101',
    date: '1 week ago',
    tags: ['#cells', '#biology'],
    image: 'https://picsum.photos/seed/biology/400/250?blur=2',
    color: 'bg-emerald-100 text-emerald-700'
  },
  {
    id: 5,
    title: 'Calculus III: Vectors',
    folder: 'Math 301',
    date: '2 weeks ago',
    tags: ['#math', '#vectors'],
    image: 'https://picsum.photos/seed/math/400/250?blur=2',
    color: 'bg-rose-100 text-rose-700'
  },
  {
    id: 6,
    title: 'Introduction to AI',
    folder: 'Computer Science',
    date: '1 month ago',
    tags: ['#ai', '#ml'],
    image: 'https://picsum.photos/seed/ai/400/250?blur=2',
    color: 'bg-indigo-100 text-indigo-700'
  }
];

export function Notes() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Visual Notes Library</h1>
          <p className="text-gray-500 mt-1">Organize and review your visual learning materials.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
            />
          </div>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
            <Filter className="w-5 h-5" />
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">New Note</span>
          </button>
        </div>
      </div>

      {/* Folders/Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {['All Notes', 'Physics 101', 'Psychology', 'History 201', 'Biology 101', 'Math 301', 'Computer Science'].map((folder, i) => (
          <button
            key={i}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              i === 0
                ? 'bg-gray-900 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {folder}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {notes.map((note) => (
          <Link to={`/notes/${note.id}`} key={note.id} className="group block bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            {/* Image Thumbnail */}
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img
                src={note.image}
                alt={note.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <button className="bg-white/20 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors w-full text-center">
                  Quick View
                </button>
              </div>
              <div className="absolute top-3 right-3">
                <button className="w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white hover:text-indigo-600 transition-colors shadow-sm">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-xs px-2.5 py-1 rounded-md font-medium flex items-center gap-1.5 ${note.color}`}>
                  <Folder className="w-3 h-3" />
                  {note.folder}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">{note.title}</h3>
              
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {note.date}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {note.tags.map((tag, i) => (
                  <span key={i} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
