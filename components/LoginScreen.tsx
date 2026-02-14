import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/Button';
import { Building2, UserCircle, Mail, Lock, ArrowRight } from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const { loginAsGuest, loginWithEmail, registerWithEmail, loading, error, clearError } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    if (isSignUp) {
      await registerWithEmail(email, password);
    } else {
      await loginWithEmail(email, password);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-gradient-to-b from-blue-700 to-blue-900 p-6">
      <div className="w-full max-w-sm space-y-6 animate-slide-up">
        {/* Header */}
        <div className="text-center text-white space-y-2">
          <div className="bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl backdrop-blur-md border border-white/20">
            <Building2 size={40} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight leading-tight">Business Simulator</h1>
          <p className="text-blue-200 text-sm font-medium opacity-90">by Aigamezo332-yt</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl p-6 shadow-2xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <Button 
              fullWidth 
              size="lg" 
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg mt-2"
            >
              {loading ? (
                <span className="opacity-80">Please wait...</span>
              ) : (
                <span className="flex items-center">
                  {isSignUp ? 'Create Account' : 'Sign In'} <ArrowRight size={18} className="ml-2" />
                </span>
              )}
            </Button>
          </form>

          {error && (
            <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-100 text-center">
              {error}
            </div>
          )}

          <div className="text-center">
            <button 
              type="button"
              onClick={() => { setIsSignUp(!isSignUp); clearError(); }}
              className="text-sm text-blue-600 font-medium hover:text-blue-800 transition-colors"
            >
              {isSignUp ? 'Already have an account? Sign In' : 'New here? Create Account'}
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-400">or</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            fullWidth 
            onClick={loginAsGuest}
            disabled={loading}
            className="border-gray-200 text-gray-600 hover:bg-gray-50"
          >
             <UserCircle className="mr-2" size={18} />
             Play as Guest
          </Button>
        </div>

        <p className="text-center text-blue-200 text-xs opacity-70">
          Cloud Save enabled. Your progress is safe with us.
        </p>
      </div>
    </div>
  );
};