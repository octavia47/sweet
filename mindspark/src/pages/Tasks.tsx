import React, { useState, useEffect, useRef } from 'react';
import { CheckSquare, Plus, Search, MoreHorizontal, Calendar, X, Loader2, Trash2 } from 'lucide-react';
import { api, Task } from '../lib/api';
import { useToast } from '../components/Toast';

const COLUMNS = ['To Do', 'In Progress', 'Review', 'Done'];
const PRIORITY_COLORS: Record<string, string> = {
  High: 'bg-red-50 text-red-700 border-red-100',
  Medium: 'bg-orange-50 text-orange-700 border-orange-100',
  Low: 'bg-green-50 text-green-700 border-green-100',
};
const COL_COLORS: Record<string, string> = {
  'To Do': 'bg-gray-100 text-gray-600',
  'In Progress': 'bg-blue-100 text-blue-700',
  'Review': 'bg-purple-100 text-purple-700',
  'Done': 'bg-green-100 text-green-700',
};

export function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState('');
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCourse, setNewCourse] = useState('');
  const [newDue, setNewDue] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [menuId, setMenuId] = useState<number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    api.getTasks().then(setTasks).catch(() => toast('Failed to load tasks', 'error')).finally(() => setLoading(false));
  }, []);

  const filtered = tasks.filter(t =>
    !searchQ || t.title.toLowerCase().includes(searchQ.toLowerCase()) || t.course.toLowerCase().includes(searchQ.toLowerCase())
  );

  const colTasks = (col: string) => filtered.filter(t => t.column_name === col).sort((a, b) => a.position - b.position);

  const addTask = async () => {
    if (!newTitle.trim() || !addingTo) return;
    try {
      const task = await api.createTask({ title: newTitle, course: newCourse, due_date: newDue, priority: newPriority, column_name: addingTo });
      setTasks(t => [...t, task]);
      setNewTitle(''); setNewCourse(''); setNewDue(''); setNewPriority('Medium'); setAddingTo(null);
      toast('Task added!');
    } catch { toast('Failed to add task', 'error'); }
  };

  const deleteTask = async (id: number) => {
    try {
      await api.deleteTask(id);
      setTasks(t => t.filter(x => x.id !== id));
      setMenuId(null);
      toast('Task deleted');
    } catch { toast('Failed to delete task', 'error'); }
  };

  const moveTask = async (taskId: number, toColumn: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.column_name === toColumn) return;
    setTasks(ts => ts.map(t => t.id === taskId ? { ...t, column_name: toColumn } : t));
    try { await api.updateTask(taskId, { column_name: toColumn }); }
    catch { toast('Failed to move task', 'error'); }
  };

  const onDragStart = (id: number) => setDraggingId(id);
  const onDragOver = (e: React.DragEvent) => e.preventDefault();
  const onDrop = (col: string) => {
    if (draggingId !== null) { moveTask(draggingId, col); setDraggingId(null); }
  };

  if (loading) return <div className="h-full flex items-center justify-center"><Loader2 className="w-8 h-8 text-indigo-600 animate-spin" /></div>;

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <CheckSquare className="w-8 h-8 text-indigo-600" /> Study Planner
          </h1>
          <p className="text-gray-500 mt-1">Organize your tasks, assignments, and study sessions.</p>
        </div>
        <div className="relative flex-1 md:w-64">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder="Search tasks..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm outline-none" />
          {searchQ && <button onClick={() => setSearchQ('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"><X className="w-4 h-4" /></button>}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full">
          {COLUMNS.map(col => (
            <div key={col} className="w-80 flex flex-col bg-gray-50/50 rounded-2xl p-4 border border-gray-100"
              onDragOver={onDragOver} onDrop={() => onDrop(col)}>
              {/* Column Header */}
              <div className="flex justify-between items-center mb-4 px-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-gray-900">{col}</h3>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${COL_COLORS[col]}`}>{colTasks(col).length}</span>
                </div>
              </div>

              {/* Tasks */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {colTasks(col).map(task => (
                  <div key={task.id}
                    draggable onDragStart={() => onDragStart(task.id)}
                    className={`bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group relative ${draggingId === task.id ? 'opacity-50' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${PRIORITY_COLORS[task.priority] || 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                        {task.priority}
                      </span>
                      <div className="relative">
                        <button onClick={() => setMenuId(menuId === task.id ? null : task.id)}
                          className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity p-1">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                        {menuId === task.id && (
                          <div className="absolute right-0 top-full mt-1 w-36 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20">
                            {COLUMNS.filter(c => c !== task.column_name).map(c => (
                              <button key={c} onClick={() => { moveTask(task.id, c); setMenuId(null); }}
                                className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 w-full text-left">
                                Move to {c}
                              </button>
                            ))}
                            <button onClick={() => deleteTask(task.id)}
                              className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full border-t border-gray-100">
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1 leading-snug">{task.title}</h4>
                    <p className="text-xs text-gray-500 mb-3">{task.course}</p>
                    {task.due_date && (
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Calendar className="w-3.5 h-3.5" />{task.due_date}
                      </div>
                    )}
                  </div>
                ))}

                {/* Add Task Form */}
                {addingTo === col ? (
                  <div className="bg-white p-4 rounded-xl border-2 border-indigo-300 shadow-sm space-y-2">
                    <input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="Task title..."
                      className="w-full text-sm font-medium text-gray-900 border-none outline-none" autoFocus
                      onKeyDown={e => e.key === 'Enter' && addTask()} />
                    <input value={newCourse} onChange={e => setNewCourse(e.target.value)} placeholder="Course (optional)"
                      className="w-full text-xs text-gray-500 border-none outline-none" />
                    <div className="flex gap-2">
                      <input value={newDue} onChange={e => setNewDue(e.target.value)} placeholder="Due date"
                        className="flex-1 text-xs text-gray-500 border border-gray-200 rounded-lg px-2 py-1 outline-none" />
                      <select value={newPriority} onChange={e => setNewPriority(e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1 outline-none text-gray-600">
                        <option>High</option><option>Medium</option><option>Low</option>
                      </select>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button onClick={addTask} className="flex-1 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold">Add</button>
                      <button onClick={() => { setAddingTo(null); setNewTitle(''); }} className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setAddingTo(col)}
                    className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-medium hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2 text-sm">
                    <Plus className="w-4 h-4" /> Add Task
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {menuId && <div className="fixed inset-0 z-10" onClick={() => setMenuId(null)} />}
    </div>
  );
}
