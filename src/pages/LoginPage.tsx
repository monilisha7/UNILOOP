import React, { useState } from 'react';
import { Lock, Mail, Eye, EyeOff, Sparkles, ArrowRight, ShieldCheck, UserCheck, RotateCw } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginPageProps {
  onLoginSuccess: (user: UserProfile) => void;
  onNavigateToSignUp: () => void;
  onNavigateToMarketplace: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNavigateToSignUp,
  onNavigateToMarketplace,
}) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotNotice, setForgotNotice] = useState<string | null>(null);

  const handleQuickDemoFill = (type: 'custom' | 'demo') => {
    if (type === 'custom') {
      setIdentifier('REG-2024-BCA-1142');
      setPassword('CampusLoop@2025');
    } else {
      setIdentifier('vaibhav.bca24@campus.edu');
      setPassword('Uniloop@2025');
    }
    setErrorMsg(null);
  };

  
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!identifier.trim() || !password) {
    setErrorMsg('Please enter your email or student ID and password.');
    return;
  }

  setErrorMsg(null);
  setIsLoading(true);

  try {
    const response = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        identifier: identifier.trim(),
        password: password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Login failed');
    }

    localStorage.setItem('uniloop_auth_session', JSON.stringify(data));

    onLoginSuccess(data.user);

  } catch (error: any) {
    setErrorMsg(error.message || 'Unable to connect to the server.');
  } finally {
    setIsLoading(false);
  }
};


   

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-[#0F1E42]/80 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-lime-400 mx-auto shadow-lg shadow-blue-500/20">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">Student Sign-In</h1>
          <p className="text-xs text-slate-300">
            Sign in with your university registration ID or college email.
          </p>
        </div>

        {/* Quick Fill Buttons */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
          <span className="text-[11px] font-bold text-cyan-300 block">⚡ Quick Demo Credentials</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoFill('custom')}
              className="flex-1 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-[11px] font-semibold transition-colors"
            >
              Use My Student ID
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoFill('demo')}
              className="flex-1 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-[11px] font-semibold transition-colors"
            >
              Use College Email
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-slate-300">Student ID or College Email</label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="e.g. REG-2024-BCA-1142 or you@college.edu"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-300">Password</label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Forgot?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white pr-10 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="accent-lime-400 rounded"
            />
            <label htmlFor="remember" className="ml-2 text-slate-300 font-medium">
              Keep me signed in
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isLoading ? <span>Signing in...</span> : <span>Sign In to UNILOOP</span>}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400 border-t border-white/10">
          <span>New to UNILOOP? </span>
          <button onClick={onNavigateToSignUp} className="text-lime-400 font-bold hover:underline">
            Register Student ID
          </button>
        </div>

      </div>

      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0F1E42] border border-white/20 rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-white">Reset Student Password</h3>
            <p className="text-xs text-slate-300">Enter your college email address.</p>
            <input
              type="email"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
              placeholder="you@college.edu"
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-xs"
            />
            {forgotNotice && <span className="text-xs text-lime-400 font-bold block">{forgotNotice}</span>}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowForgotModal(false)}
                className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-xs font-bold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setForgotNotice('Reset link sent to campus inbox! (Simulated)');
                  setTimeout(() => setShowForgotModal(false), 1600);
                }}
                className="px-3 py-1.5 rounded-lg bg-lime-400 text-slate-950 text-xs font-bold"
              >
                Send Link
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
  };
