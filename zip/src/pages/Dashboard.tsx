import React from 'react';
import { Clock, FileText, BrainCircuit, Sparkles, TrendingUp, CheckCircle2, ChevronRight, MoreHorizontal } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', hours: 2 },
  { name: 'Tue', hours: 4 },
  { name: 'Wed', hours: 3 },
  { name: 'Thu', hours: 5 },
  { name: 'Fri', hours: 2 },
  { name: 'Sat', hours: 6 },
  { name: 'Sun', hours: 4 },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back, Alex! 👋</h1>
          <p className="text-gray-500 mt-2">You're on a 5-day streak. Keep it up!</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Generate Study Plan
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Study Hours', value: '24.5', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+2.5h this week' },
          { label: 'Notes Created', value: '128', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50', trend: '+12 this week' },
          { label: 'Cards Mastered', value: '84%', icon: BrainCircuit, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+5% this week' },
          { label: 'AI Insights', value: '42', icon: Sparkles, color: 'text-amber-600', bg: 'bg-amber-50', trend: '12 new insights' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {stat.trend.split(' ')[0]}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-sm text-gray-500 mt-1 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chart */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Weekly Activity</h2>
              <select className="bg-gray-50 border-none text-sm font-medium text-gray-600 rounded-lg px-3 py-1.5 focus:ring-0">
                <option>This Week</option>
                <option>Last Week</option>
              </select>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ stroke: '#e5e7eb', strokeWidth: 2, strokeDasharray: '4 4' }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Notes */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Notes</h2>
              <button className="text-indigo-600 text-sm font-medium hover:text-indigo-700 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Cognitive Psychology Ch. 4', subject: 'Psychology', time: '2 hours ago', color: 'bg-purple-100 text-purple-700' },
                { title: 'Quantum Mechanics Intro', subject: 'Physics', time: '5 hours ago', color: 'bg-blue-100 text-blue-700' },
                { title: 'European History: WWII', subject: 'History', time: '1 day ago', color: 'bg-amber-100 text-amber-700' },
              ].map((note, i) => (
                <div key={i} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{note.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${note.color}`}>{note.subject}</span>
                        <span className="text-xs text-gray-400">• {note.time}</span>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 p-2">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          {/* AI Suggestions */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="flex items-center gap-2 mb-4 relative z-10">
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <h2 className="text-lg font-bold">AI Study Suggestions</h2>
            </div>
            <div className="space-y-4 relative z-10">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <p className="text-sm leading-relaxed">You've been studying Physics for 3 hours. Taking a 15-minute break will improve retention by 20%.</p>
                <button className="mt-3 text-xs font-semibold bg-white text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
                  Start Break Timer
                </button>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <p className="text-sm leading-relaxed">Review your Psychology flashcards. You have 15 cards due for spaced repetition.</p>
                <button className="mt-3 text-xs font-semibold bg-white text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
                  Review Now
                </button>
              </div>
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Tasks</h2>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { task: 'Read Chapter 5', course: 'Biology 101', due: 'Today, 5:00 PM', priority: 'high' },
                { task: 'Submit Essay Draft', course: 'History 201', due: 'Tomorrow', priority: 'medium' },
                { task: 'Lab Report', course: 'Physics 301', due: 'Friday', priority: 'low' },
              ].map((task, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <button className="mt-0.5 text-gray-300 hover:text-indigo-500 transition-colors">
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <div>
                    <h4 className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">{task.task}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{task.course} • {task.due}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2.5 border border-dashed border-gray-300 text-gray-500 rounded-xl font-medium hover:border-indigo-300 hover:text-indigo-600 transition-colors text-sm flex items-center justify-center gap-2">
              + Add New Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
