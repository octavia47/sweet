import React from 'react';
import { CheckSquare, Plus, Filter, Search, MoreHorizontal, Clock, AlertCircle, Calendar, User } from 'lucide-react';

export function Tasks() {
  const columns = [
    {
      title: 'To Do',
      count: 5,
      color: 'bg-gray-100 text-gray-600',
      tasks: [
        { title: 'Read Chapter 5', course: 'Biology 101', due: 'Today', priority: 'High', color: 'bg-red-50 text-red-700 border-red-100' },
        { title: 'Draft Essay Outline', course: 'History 201', due: 'Tomorrow', priority: 'Medium', color: 'bg-orange-50 text-orange-700 border-orange-100' },
      ]
    },
    {
      title: 'In Progress',
      count: 2,
      color: 'bg-blue-100 text-blue-700',
      tasks: [
        { title: 'Lab Report Analysis', course: 'Physics 301', due: 'Friday', priority: 'High', color: 'bg-red-50 text-red-700 border-red-100' },
      ]
    },
    {
      title: 'Review',
      count: 3,
      color: 'bg-purple-100 text-purple-700',
      tasks: [
        { title: 'Peer Review Drafts', course: 'English 102', due: 'Next Week', priority: 'Low', color: 'bg-green-50 text-green-700 border-green-100' },
      ]
    },
    {
      title: 'Done',
      count: 12,
      color: 'bg-green-100 text-green-700',
      tasks: [
        { title: 'Midterm Prep', course: 'Math 202', due: 'Completed', priority: 'High', color: 'bg-gray-50 text-gray-500 border-gray-200' },
      ]
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <CheckSquare className="w-8 h-8 text-indigo-600" />
            Study Planner
          </h1>
          <p className="text-gray-500 mt-1">Organize your tasks, assignments, and study sessions.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm"
            />
          </div>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
            <Filter className="w-5 h-5" />
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">New Task</span>
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full">
          {columns.map((col, i) => (
            <div key={i} className="w-80 flex flex-col bg-gray-50/50 rounded-2xl p-4 border border-gray-100">
              {/* Column Header */}
              <div className="flex justify-between items-center mb-4 px-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-gray-900">{col.title}</h3>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.color}`}>
                    {col.count}
                  </span>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              {/* Tasks List */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                {col.tasks.map((task, j) => (
                  <div key={j} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${task.color}`}>
                        {task.priority}
                      </span>
                      <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1 leading-snug">{task.title}</h4>
                    <p className="text-xs text-gray-500 mb-4">{task.course}</p>
                    
                    <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        {task.due}
                      </div>
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-600">
                          AM
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Add Task Button */}
                <button className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-medium hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2 text-sm">
                  <Plus className="w-4 h-4" />
                  Add Task
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
