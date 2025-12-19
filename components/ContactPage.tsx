import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { translations } from '../translations';

interface AuthPageProps {
  initialMode: 'login' | 'signup';
  onSuccessfulAuth: () => void;
}

const ContactPage: React.FC<AuthPageProps> = ({ initialMode, onSuccessfulAuth }) => {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const t = translations.en;

  useEffect(() => {
    setIsLogin(initialMode === 'login');
  }, [initialMode]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setError("Authentication service is not available. Please set SUPABASE_URL and SUPABASE_ANON_KEY environment variables.");
      return;
    }
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onSuccessfulAuth();
      } else {
        // First, sign up the user.
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
          },
        });

        if (signUpError) {
            // Re-throw to be caught by the catch block
            throw signUpError;
        }

        // After a successful sign-up, attempt to sign in immediately.
        // This will provide a seamless experience if email verification is disabled.
        // If it's enabled, the catch block will handle the "Email not confirmed" error gracefully.
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });

        if (signInError) {
            // Re-throw to be caught by the catch block
            throw signInError;
        }
        
        onSuccessfulAuth();
      }
    } catch (err: any) {
      let friendlyMessage: string;
      const errorMessage = err.error_description || err.message;
      
      if (errorMessage?.includes('Invalid login credentials')) {
        friendlyMessage = t.authErrorInvalidCredentials;
      } else if (errorMessage?.includes('Email not confirmed')) {
        friendlyMessage = t.authErrorEmailNotConfirmed;
      } else if (errorMessage?.includes('User already registered')) {
        friendlyMessage = t.authErrorUserExists;
      } else {
        friendlyMessage = t.authError;
      }
      setError(friendlyMessage);
    } finally {
      setLoading(false);
    }
  };

  const EyeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
    </svg>
  );

  const EyeSlashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074L3.707 2.293zM10 12a2 2 0 11-4 0 2 2 0 014 0z" />
      <path d="M2 10s3.923-6 8-6 8 6 8 6-3.923 6-8 6-8-6-8-6zm7.293-1.293a1 1 0 011.414 0l.001.001a1 1 0 010 1.414l-.001.001a1 1 0 01-1.414 0l-.001-.001a1 1 0 010-1.414l.001-.001z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="max-w-md mx-auto bg-white/80 dark:bg-slate-800/60 backdrop-blur-xl p-8 md:p-12 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700/50 animate-fade-in transition-all duration-300 hover:shadow-amber-500/10">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500 dark:from-amber-300 dark:to-orange-400 mb-6 text-center">
        {isLogin ? t.authTitleLogin : t.authTitleSignUp}
      </h1>
      <form onSubmit={handleAuth} className="space-y-6">
        {!isLogin && (
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-gray-300">{t.authNameLabel}</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              className="mt-1 w-full p-3 text-slate-900 dark:text-gray-200 bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 hover:border-amber-400 dark:hover:border-amber-500/50"
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-gray-300">{t.authEmailLabel}</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            className="mt-1 w-full p-3 text-slate-900 dark:text-gray-200 bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 hover:border-amber-400 dark:hover:border-amber-500/50"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-gray-300">{t.authPasswordLabel}</label>
          <div className="relative mt-1">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
              className="w-full p-3 pr-10 text-slate-900 dark:text-gray-200 bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 hover:border-amber-400 dark:hover:border-amber-500/50"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>
        {error && <p className="text-red-500 dark:text-red-400 text-sm text-center">{error}</p>}
        {message && <p className="text-green-600 dark:text-green-400 text-sm text-center">{message}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl hover:shadow-amber-500/30 transform hover:-translate-y-1 active:scale-95 transition-all duration-300 text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110"
        >
          {loading ? '...' : (isLogin ? t.authLoginButton : t.authSignUpButton)}
        </button>
      </form>
      
      <div className="mt-6 text-center">
        <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-amber-600 dark:text-amber-400 hover:underline hover:text-amber-700 dark:hover:text-amber-300 transition-colors">
          {isLogin ? t.authToggleToSignUp : t.authToggleToLogin}
        </button>
      </div>
    </div>
  );
};

export default ContactPage;