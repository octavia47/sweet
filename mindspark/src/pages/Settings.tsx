import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Palette, Type, Layout, Sparkles, User, Bell, Shield, Monitor, Moon, Sun, CheckCircle2, Save, Loader2 } from 'lucide-react';
import { api } from '../lib/api';
import { useToast } from '../components/Toast';

export function Settings() {
  const [activeTab, setActiveTab] = useState('appearance');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [theme, setTheme] = useState('light');
  const [userData, setUserData] = useState({ name: 'Alex Johnson', email: 'alex@mindspark.app' });
  const [geminiKey, setGeminiKey] = useState('');
  const [notifications, setNotifications] = useState({ studyReminders: true, streakAlerts: true, aiSuggestions: true });
  const { toast } = useToast();

  useEffect(() => {
    api.getSettings().then(({ user, settings }) => {
      if (user) setUserData({ name: user.name, email: user.email });
      if (settings.theme) setTheme(settings.theme);
      if (settings.geminiKey) setGeminiKey(settings.geminiKey);
      if (settings.notifications) setNotifications(JSON.parse(settings.notifications));
    }).catch(() => { }).finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      await api.updateSettings({
        user: userData,
        settings: {
          theme,
          geminiKey,
          notifications: JSON.stringify(notifications),
        },
      });
      toast('Settings saved!');
    } catch { toast('Failed to save settings', 'error'); }
    finally { setSaving(false); }
  };

  const tabs = [
    { id: 'appearance', label: 'Appearance', icon: Palette, section: 'Workspace' },
    { id: 'editor', label: 'Editor', icon: Layout, section: 'Workspace' },
    { id: 'ai', label: 'AI Assistant', icon: Sparkles, section: 'Workspace' },
    { id: 'profile', label: 'Profile', icon: User, section: 'Account' },
    { id: 'notifications', label: 'Notifications', icon: Bell, section: 'Account' },
    { id: 'security', label: 'Security', icon: Shield, section: 'Account' },
  ];

  if (loading) return <div className="h-full flex items-center justify-center"><Loader2 className="w-8 h-8 text-indigo-600 animate-spin" /></div>;

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <SettingsIcon className="w-8 h-8 text-indigo-600" /> Settings
          </h1>
          <p className="text-gray-500 mt-1">Manage your account, preferences, and AI settings.</p>
        </div>
        <button onClick={save} disabled={saving}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm flex items-center gap-2">
          {saving ? <><Loader2 className="w-4 h-4 animate-spin" />Saving...</> : <><Save className="w-4 h-4" />Save Changes</>}
        </button>
      </div>

      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Sidebar */}
        <div className="w-56 shrink-0 flex flex-col gap-1">
          {['Workspace', 'Account'].map(section => (
            <React.Fragment key={section}>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 px-4 mt-3">{section}</div>
              {tabs.filter(t => t.section === section).map(tab => (
                <button key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors text-sm ${activeTab === tab.id ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <tab.icon className="w-4 h-4" />{tab.label}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-6">
          {/* Appearance */}
          {activeTab === 'appearance' && (
            <>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Monitor className="w-5 h-5 text-indigo-600" /> Theme</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'light', label: 'Light Mode', icon: Sun, preview: 'bg-gray-50 border-gray-200' },
                    { value: 'dark', label: 'Dark Mode', icon: Moon, preview: 'bg-gray-900 border-gray-800' },
                    { value: 'system', label: 'System Sync', icon: Monitor, preview: 'bg-gradient-to-br from-gray-100 to-gray-800 border-gray-300' },
                  ].map(t => (
                    <button key={t.value} onClick={() => setTheme(t.value)}
                      className={`border-2 rounded-xl p-4 flex flex-col items-center gap-3 relative transition-colors ${theme === t.value ? 'border-indigo-600' : 'border-transparent hover:border-gray-200'}`}>
                      {theme === t.value && <div className="absolute top-2 right-2 text-indigo-600"><CheckCircle2 className="w-5 h-5" /></div>}
                      <div className={`w-full h-24 rounded-lg border flex items-center justify-center ${t.preview}`}>
                        <t.icon className="w-8 h-8 text-gray-500" />
                      </div>
                      <span className={`font-medium text-sm ${theme === t.value ? 'text-gray-900' : 'text-gray-600'}`}>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Type className="w-5 h-5 text-indigo-600" /> Typography</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Font Family</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[{ font: 'Inter', class: 'font-sans', desc: 'Clean & Modern' },
                      { font: 'Merriweather', class: 'font-serif', desc: 'Classic & Readable' },
                      { font: 'JetBrains', class: 'font-mono', desc: 'Technical & Precise' }].map((f, i) => (
                        <button key={f.font} className={`border-2 rounded-xl p-4 text-left transition-colors ${i === 0 ? 'border-indigo-600 bg-indigo-50' : 'border-transparent hover:border-gray-200'}`}>
                          <span className={`block text-lg font-bold text-gray-900 mb-1 ${f.class}`}>{f.font}</span>
                          <span className="text-xs text-gray-500">{f.desc}</span>
                        </button>
                      ))}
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

          {/* AI */}
          {activeTab === 'ai' && (
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-indigo-600" /> Gemini AI Settings</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gemini API Key</label>
                  <input type="password" value={geminiKey} onChange={e => setGeminiKey(e.target.value)}
                    placeholder="AIza...your-gemini-api-key"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 font-mono" />
                  <p className="text-xs text-gray-500 mt-2">Get your key at <a href="https://aistudio.google.com" target="_blank" className="text-indigo-600 hover:underline">aistudio.google.com</a>. Stored locally only.</p>
                </div>
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
                  <h4 className="font-semibold text-indigo-900 mb-2">AI Features</h4>
                  <ul className="space-y-2 text-sm text-indigo-700">
                    {['📝 Generate personalized study plans', '✨ Summarize and expand notes', '🃏 Auto-generate flashcards from notes', '🧠 Analyze flashcard session performance'].map(f => (
                      <li key={f} className="flex items-center gap-2">{f}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Profile */}
          {activeTab === 'profile' && (
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><User className="w-5 h-5 text-indigo-600" /> Profile</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                    {userData.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{userData.name}</h4>
                    <p className="text-gray-500 text-sm">{userData.email}</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input value={userData.name} onChange={e => setUserData(u => ({ ...u, name: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input value={userData.email} onChange={e => setUserData(u => ({ ...u, email: e.target.value }))}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Bell className="w-5 h-5 text-indigo-600" /> Notifications</h3>
              <div className="space-y-4">
                {[
                  { key: 'studyReminders', label: 'Study Reminders', desc: 'Get reminded to study based on your schedule' },
                  { key: 'streakAlerts', label: 'Streak Alerts', desc: 'Notified when your streak is at risk' },
                  { key: 'aiSuggestions', label: 'AI Suggestions', desc: 'Receive proactive suggestions from your AI tutor' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-900">{label}</p>
                      <p className="text-sm text-gray-500">{desc}</p>
                    </div>
                    <button onClick={() => setNotifications(n => ({ ...n, [key]: !n[key as keyof typeof n] }))}
                      className={`relative w-12 h-6 rounded-full transition-colors ${notifications[key as keyof typeof notifications] ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${notifications[key as keyof typeof notifications] ? 'translate-x-7' : 'translate-x-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Other tabs placeholder */}
          {!['appearance', 'ai', 'profile', 'notifications'].includes(activeTab) && (
            <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                <SettingsIcon className="w-10 h-10 text-indigo-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Coming Soon</h3>
              <p className="text-gray-500 max-w-md">This section is being built. Check back soon for more options.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
