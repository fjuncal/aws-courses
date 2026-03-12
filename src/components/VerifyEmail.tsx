import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { KeyRound, AlertCircle, Mail, ArrowLeft, CheckCircle2, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function VerifyEmail() {
  const { user, logout } = useAuth();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const expectedCode = user?.user_metadata?.verify_code;

      if (code !== expectedCode) {
        throw new Error('Invalid verification code. Please try again.');
      }

      const { error: updateError } = await supabase.auth.updateUser({
        data: { custom_verified: true }
      });

      if (updateError) throw updateError;

      // Force a session refresh to update the user object in context
      window.location.reload();

    } catch (err: any) {
      setError(err.message || 'Invalid verification code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    
    try {
      setResendMessage('');
      setError('');
      setLoading(true);
      
      const newCode = Math.floor(100000 + Math.random() * 900000).toString();
      
      const { error } = await supabase.auth.updateUser({ 
        data: { verify_code: newCode } 
      });
      
      if (error) throw error;
      
      setResendMessage('A new code has been generated!');
      setCountdown(30);
      
    } catch (err: any) {
      setError('Failed to resend code: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="bg-slate-900 p-8 text-center relative">
          <div className="bg-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/30">
            <Mail className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Verify your email</h1>
          <p className="text-slate-400">
            We've sent a 6-digit code to <br/>
            <strong className="text-white">{user?.email}</strong>
          </p>
        </div>
        
        <div className="p-8">
          {/* MOCK EMAIL NOTIFICATION - Remove in production */}
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl text-blue-800 dark:text-blue-400 text-sm">
            <p className="font-semibold mb-1 flex items-center gap-2">
              <AlertCircle size={16} /> Mock Email System
            </p>
            <p className="mb-2 text-blue-700 dark:text-blue-400">
              In a real app, you would use an API like Resend or SendGrid to email this code. For this demo, your code is:
            </p>
            <div className="bg-white dark:bg-slate-800 py-2 px-3 rounded border border-blue-100 dark:border-blue-900/30 font-mono text-lg font-bold text-center tracking-widest text-blue-900 dark:text-blue-300">
              {user?.user_metadata?.verify_code}
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3 text-red-700 dark:text-red-400 text-sm">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {resendMessage && (
            <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-start gap-3 text-emerald-700 dark:text-emerald-400 text-sm">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              <p>{resendMessage}</p>
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Verification Code</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={18} />
                <input 
                  type="text" 
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-center text-lg tracking-widest font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                  placeholder="123456"
                  maxLength={6}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading || code.length < 6}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-sm disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Verify Account'
              )}
            </button>
          </form>

          <div className="mt-8 flex flex-col items-center gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Didn't receive the code?{' '}
              <button 
                onClick={handleResend}
                disabled={countdown > 0}
                className={`font-bold ${countdown > 0 ? 'text-slate-400 dark:text-slate-600 cursor-not-allowed' : 'text-orange-600 hover:text-orange-700 dark:text-orange-500 dark:hover:text-orange-400'}`}
              >
                {countdown > 0 ? `Resend in ${countdown}s` : 'Resend'}
              </button>
            </p>
            
            <button 
              onClick={logout}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-sm font-medium flex items-center gap-2"
            >
              <LogOut size={16} /> Sign out and try another account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
