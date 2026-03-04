import React, { useState } from 'react';
import { Settings as SettingsIcon, Palette, Type, Layout, Sparkles, User, Bell, Shield, Monitor, Moon, Sun, CheckCircle2 } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState('appearance');

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <SettingsIcon className="w-8 h-8 text-indigo-600" />
            Settings
          </h1>
          <p className="text-gray-500 mt-1">Manage your account, preferences, and AI settings.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm">
          Save Changes
        </button>
      </div>

      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Settings Sidebar */}
        <div className="w-64 shrink-0 flex flex-col gap-2">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 px-4">Workspace</div>
          <button className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'appearance' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActiveTab('appearance')}>
            <Palette className="w-5 h-5" /> Appearance
          </button>
          <button className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'editor' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActiveTab('editor')}>
            <Layout className="w-5 h-5" /> Editor
          </button>
          <button className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'ai' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActiveTab('ai')}>
            <Sparkles className="w-5 h-5" /> AI Assistant
          </button>
          
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mt-6 mb-2 px-4">Account</div>
          <button className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'profile' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActiveTab('profile')}>
            <User className="w-5 h-5" /> Profile
          </button>
          <button className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'notifications' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActiveTab('notifications')}>
            <Bell className="w-5 h-5" /> Notifications
          </button>
          <button className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'security' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActiveTab('security')}>
            <Shield className="w-5 h-5" /> Security
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto pr-4 space-y-8">
          {activeTab === 'appearance' && (
            <>
              {/* Theme Selection */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-indigo-600" /> Theme
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <button className="border-2 border-indigo-600 rounded-xl p-4 flex flex-col items-center gap-3 relative overflow-hidden group">
                    <div className="absolute top-2 right-2 text-indigo-600">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="w-full h-24 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center">
                      <Sun className="w-8 h-8 text-gray-400" />
                    </div>
                    <span className="font-medium text-gray-900">Light Mode</span>
                  </button>
                  <button className="border-2 border-transparent hover:border-gray-200 rounded-xl p-4 flex flex-col items-center gap-3 transition-colors">
                    <div className="w-full h-24 bg-gray-900 rounded-lg border border-gray-800 flex items-center justify-center">
                      <Moon className="w-8 h-8 text-gray-500" />
                    </div>
                    <span className="font-medium text-gray-600">Dark Mode</span>
                  </button>
                  <button className="border-2 border-transparent hover:border-gray-200 rounded-xl p-4 flex flex-col items-center gap-3 transition-colors">
                    <div className="w-full h-24 bg-gradient-to-br from-gray-100 to-gray-800 rounded-lg border border-gray-300 flex items-center justify-center">
                      <Monitor className="w-8 h-8 text-gray-500" />
                    </div>
                    <span className="font-medium text-gray-600">System Sync</span>
                  </button>
                </div>
              </div>

              {/* Typography */}
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Type className="w-5 h-5 text-indigo-600" /> Typography
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                    <div className="grid grid-cols-3 gap-4">
                      <button className="border-2 border-indigo-600 bg-indigo-50 rounded-xl p-4 text-left">
                        <span className="block font-sans text-lg font-bold text-gray-900 mb-1">Inter</span>
                        <span className="text-xs text-gray-500">Clean & Modern</span>
                      </button>
                      <button className="border-2 border-transparent hover:border-gray-200 rounded-xl p-4 text-left transition-colors">
                        <span className="block font-serif text-lg font-bold text-gray-900 mb-1">Merriweather</span>
                        <span className="text-xs text-gray-500">Classic & Readable</span>
                      </button>
                      <button className="border-2 border-transparent hover:border-gray-200 rounded-xl p-4 text-left transition-colors">
                        <span className="block font-mono text-lg font-bold text-gray-900 mb-1">JetBrains</span>
                        <span className="text-xs text-gray-500">Technical & Precise</span>
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Base Font Size</label>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">A</span>
                      <input type="range" min="12" max="20" defaultValue="16" className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                      <span className="text-lg font-bold text-gray-900">A</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab !== 'appearance' && (
            <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                <SettingsIcon className="w-10 h-10 text-indigo-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Settings Category</h3>
              <p className="text-gray-500 max-w-md">This section is currently under development. Check back later for more customization options.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
