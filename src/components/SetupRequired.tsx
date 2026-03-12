import React from 'react';
import { Database, Key, ArrowRight } from 'lucide-react';

export default function SetupRequired() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden p-8 sm:p-12">
        <div className="bg-emerald-100 dark:bg-emerald-900/30 w-20 h-20 rounded-full flex items-center justify-center mb-6">
          <Database className="text-emerald-600 dark:text-emerald-400" size={32} />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">Supabase Setup Required</h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
          Your application is ready, but it needs to be connected to your Supabase project to handle authentication and database storage.
        </p>

        <div className="space-y-6">
          <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 rounded-xl">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
              <Key size={18} className="text-slate-500 dark:text-slate-400" />
              Add Environment Variables
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              Open the <strong>Settings</strong> menu in AI Studio (top right), go to <strong>Environment Variables</strong>, and add the following keys from your Supabase project settings (Project Settings &gt; API):
            </p>
            <ul className="space-y-2 font-mono text-sm">
              <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                VITE_SUPABASE_URL
              </li>
              <li className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                VITE_SUPABASE_ANON_KEY
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 p-6 rounded-xl">
            <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">Database Setup</h3>
            <p className="text-sm text-blue-800 dark:text-blue-400 mb-4">
              You also need to run the SQL script provided in the chat to create the necessary tables (<code className="bg-blue-100 dark:bg-blue-900/50 px-1 py-0.5 rounded">user_progress</code> and <code className="bg-blue-100 dark:bg-blue-900/50 px-1 py-0.5 rounded">exam_history</code>) in your Supabase SQL Editor.
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <div className="animate-pulse w-2 h-2 rounded-full bg-orange-500"></div>
          Waiting for configuration... The app will reload automatically.
        </div>
      </div>
    </div>
  );
}
