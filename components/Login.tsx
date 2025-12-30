import React, { useState, useEffect, useRef } from 'react';
import { LogIn, Mail, Lock, User, Chrome } from 'lucide-react';
import { backendApi } from '../services/backendApi';

interface LoginProps {
  onLoginSuccess: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const googleButtonRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await backendApi.auth.login(email, password);
      } else {
        await backendApi.auth.register(email, password, name);
      }
      onLoginSuccess();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  // Initialize Google Sign-In when component mounts
  useEffect(() => {
    const initGoogleSignIn = () => {
      const google = (window as any).google;
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
      
      if (!google || !google.accounts || !clientId) {
        return; // Will show error if user tries to use it
      }

      try {
        google.accounts.id.initialize({
          client_id: clientId,
          callback: async (response: any) => {
            try {
              setLoading(true);
              setError('');
              
              if (!response || !response.credential) {
                throw new Error('No credential received from Google');
              }
              
              console.log('Google credential received, calling backend...');
              const result = await backendApi.auth.loginWithGoogle(response.credential);
              console.log('Google login successful:', result);
              onLoginSuccess();
            } catch (err: any) {
              console.error('Google login error:', err);
              const errorMsg = err.message || 'Google login failed. Please try again.';
              setError(errorMsg);
              setLoading(false);
            }
          }
        });

        // Render button if container exists
        if (googleButtonRef.current) {
          google.accounts.id.renderButton(googleButtonRef.current, {
            theme: 'outline',
            size: 'large',
            width: 300, // Use number instead of percentage
            text: 'signin_with',
            locale: 'en'
          });
        }
      } catch (err) {
        console.error('Google Sign-In initialization error:', err);
      }
    };

    // Wait for Google script to load
    if ((window as any).google) {
      initGoogleSignIn();
    } else {
      // Try again after a delay
      const timer = setTimeout(() => {
        if ((window as any).google) {
          initGoogleSignIn();
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [onLoginSuccess]);

  const handleGoogleLogin = () => {
    const google = (window as any).google;
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    
    if (!google || !google.accounts) {
      setError('Google Sign-In not loaded. Please refresh the page.');
      return;
    }
    
    if (!clientId) {
      setError('Google Client ID not configured. Please check your environment variables.');
      return;
    }

    // Trigger One Tap prompt
    google.accounts.id.prompt((notification: any) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        // One Tap not shown, button will be available
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4">
            <LogIn className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">ZakVibe Intelligence</h1>
          <p className="text-gray-600 mt-2">
            {isLogin ? 'Welcome back!' : 'Create your account'}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* Google Sign In Button Container */}
        <div className="mb-4">
          <div ref={googleButtonRef} className="w-full flex justify-center"></div>
          {!import.meta.env.VITE_GOOGLE_CLIENT_ID && (
            <p className="text-xs text-red-500 mt-2 text-center">
              Google Client ID not configured. Please set VITE_GOOGLE_CLIENT_ID in your .env file.
            </p>
          )}
          {/* Fallback button */}
          {import.meta.env.VITE_GOOGLE_CLIENT_ID && (
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full mt-2 py-3 px-4 bg-white border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Chrome className="w-5 h-5" />
              Continue with Google
            </button>
          )}
        </div>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">Or continue with email</span>
          </div>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="John Doe"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Toggle Login/Register */}
        <div className="mt-6 text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-blue-600 font-medium hover:text-blue-700"
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </div>

        {/* Demo Mode Notice */}
        <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800">
          <strong>Note:</strong> Make sure you've set up your backend and Neon database first. See backend/README.md for setup instructions.
        </div>
      </div>
    </div>
  );
};

