import React, { useState, useEffect, useCallback } from 'react';
import { Clock, FileText, BrainCircuit, Sparkles, TrendingUp, CheckCircle2, ChevronRight, MoreHorizontal, X, Loader2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import { api, Stats, Note, Task, ActivityPoint } from '../lib/api';
import { useToast } from '../components/Toast';

export function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activity, setActivity] = useState<ActivityPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [studyPlan, setStudyPlan] = useState<Array<{ day: string; task: string; duration: string; tip: string }> | null>(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [showPlan, setShowPlan] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    Promise.all([api.getStats(), api.getNotes(), api.getTasks(), api.getActivity()])
      .then(([s, n, t, a]) => {
        setStats(s); setNotes(n.slice(0, 3));
        setTasks(t.filter((x: Task) => x.column_name !== 'Done').slice(0, 3));
        setActivity(a);
      })
      .catch(() => toast('Failed to load dashboard data', 'error'))
      .finally(() => setLoading(false));
  }, []);

  const handleStudyPlan = async () => {
    if (!stats) return;
    setPlanLoading(true);
    setShowPlan(true);
    try {
      const { plan } = await api.generateStudyPlan({
        notes: stats.totalNotes, tasks: stats.totalTasks,
        hoursThisWeek: stats.hoursThisWeek, streak: stats.streak,
      });
      setStudyPlan(plan);
    } catch {
      toast('AI unavailable — check your GEMINI_API_KEY', 'error');
      setShowPlan(false);
    } finally {
      setPlanLoading(false);
    }
  };

  const statCards = stats ? [
    { label: 'Study Hours', value: `${stats.hoursThisWeek}h`, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+2.5h this week' },
    { label: 'Notes Created', value: String(stats.totalNotes), icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50', trend: '+12 this week' },
    { label: 'Cards Mastered', value: `${stats.masteryPct}%`, icon: BrainCircuit, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+5% this week' },
    { label: 'AI Insights', value: String(stats.aiInsights), icon: Sparkles, color: 'text-amber-600', bg: 'bg-amber-50', trend: '12 new insights' },
  ] : [];

  const folderColors: Record<string, string> = {
    'Physics 101': 'bg-blue-100 text-blue-700',
    'Psychology': 'bg-purple-100 text-purple-700',
    'History 201': 'bg-amber-100 text-amber-700',
    'Biology 101': 'bg-emerald-100 text-emerald-700',
    'Math 301': 'bg-rose-100 text-rose-700',
    'Computer Science': 'bg-indigo-100 text-indigo-700',
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
    </div>
  );

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Study Plan Modal */}
      {showPlan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between rounded-t-3xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Your AI Study Plan</h2>
                  <p className="text-sm text-gray-500">Personalized 7-day schedule</p>
                </div>
              </div>
              <button onClick={() => setShowPlan(false)} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              {planLoading ? (
                <div className="flex flex-col items-center gap-4 py-12">
                  <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                  <p className="text-sm text-gray-500">Generating your personalized plan...</p>
                </div>
              ) : studyPlan && (
                <div className="space-y-4">
                  {studyPlan.map((item, i) => (
                    <div key={i} className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-indigo-700">{item.day}</span>
                        <span className="text-xs bg-white text-indigo-600 px-2.5 py-1 rounded-full font-semibold border border-indigo-100">{item.duration}</span>
                      </div>
                      <p className="font-semibold text-gray-900 mb-1">{item.task}</p>
                      <p className="text-sm text-gray-600 italic">{item.tip}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Welcome back, {stats?.userName?.split(' ')[0] ?? 'Alex'}! 👋
          </h1>
          <p className="text-gray-500 mt-2">You're on a {stats?.streak ?? 5}-day streak. Keep it up!</p>
        </div>
        <button onClick={handleStudyPlan}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow-md flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Generate Study Plan
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}><stat.icon className="w-6 h-6" /></div>
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />{stat.trend.split(' ')[0]}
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
        {/* Left: Chart + Recent Notes */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Weekly Activity</h2>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0/0.1)' }}
                    cursor={{ stroke: '#e5e7eb', strokeWidth: 2, strokeDasharray: '4 4' }} />
                  <Area type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Notes</h2>
              <Link to="/notes" className="text-indigo-600 text-sm font-medium hover:text-indigo-700 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {notes.map((note) => (
                <Link to={`/notes/${note.id}`} key={note.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{note.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${folderColors[note.folder] || 'bg-gray-100 text-gray-600'}`}>{note.folder}</span>
                        <span className="text-xs text-gray-400">• {new Date(note.updated_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
              {notes.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No notes yet. <Link to="/notes" className="text-indigo-600">Create one!</Link></p>}
            </div>
          </div>
        </div>

        {/* Right: AI + Tasks */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="flex items-center gap-2 mb-4 relative z-10">
              <Sparkles className="w-5 h-5 text-indigo-200" />
              <h2 className="text-lg font-bold">AI Study Suggestions</h2>
            </div>
            <div className="space-y-4 relative z-10">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <p className="text-sm leading-relaxed">Review your flashcards — you have cards due for spaced repetition today!</p>
                <Link to="/flashcards">
                  <button className="mt-3 text-xs font-semibold bg-white text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">Review Now</button>
                </Link>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <p className="text-sm leading-relaxed">You've been on a {stats?.streak}-day streak! Keep studying to maintain your momentum.</p>
                <button onClick={handleStudyPlan} className="mt-3 text-xs font-semibold bg-white text-indigo-600 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors">
                  Generate Plan
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Upcoming Tasks</h2>
              <Link to="/tasks"><button className="text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-5 h-5" /></button></Link>
            </div>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3 group">
                  <div className="mt-0.5 text-gray-300"><CheckCircle2 className="w-5 h-5" /></div>
                  <div>
                    <h4 className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">{task.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{task.course} • {task.due_date}</p>
                  </div>
                </div>
              ))}
              {tasks.length === 0 && <p className="text-sm text-gray-400 text-center py-2">All caught up! 🎉</p>}
            </div>
            <Link to="/tasks">
              <button className="w-full mt-6 py-2.5 border border-dashed border-gray-300 text-gray-500 rounded-xl font-medium hover:border-indigo-300 hover:text-indigo-600 transition-colors text-sm flex items-center justify-center gap-2">
                + Add New Task
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
