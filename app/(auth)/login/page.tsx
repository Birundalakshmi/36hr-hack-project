'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, ArrowRight, Sun, Moon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ROUTES } from '@/lib/constants';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'agent' as 'agent' | 'contractor',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { login, isLoading, isTransitioning } = useAuth();
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const success = await login(formData.email, formData.password);
    
    if (success) {
      showToast('Welcome back!', 'success');
      const dashboardRoute = formData.role === 'agent' 
        ? ROUTES.AGENT_DASHBOARD 
        : ROUTES.CONTRACTOR_DASHBOARD;
      router.push(dashboardRoute);
    } else {
      showToast('Invalid email or password', 'error');
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Demo credentials for easy testing
  const demoCredentials = {
    agent: { email: 'sarah.johnson@propertycare.com', password: 'demo123' },
    contractor: { email: 'mike@mikesplumbing.com', password: 'demo123' },
  };

  const fillDemoCredentials = (role: 'agent' | 'contractor') => {
    setFormData(prev => ({
      ...prev,
      email: demoCredentials[role].email,
      password: demoCredentials[role].password,
      role,
    }));
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 relative overflow-hidden transition-all duration-500 ease-out ${
      isTransitioning 
        ? 'animate-slide-out-left opacity-0 scale-95 blur-sm' 
        : 'opacity-100 scale-100 blur-0'
    }`}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-slate-300 rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-pulse"></div>
      </div>

      {/* Login form */}
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 animate-fade-in relative">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="absolute top-4 right-4 p-2 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200 transform hover:scale-110"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          
          {/* Header */}
          <div className="text-center mb-8">
            <Link 
              href="/"
              className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 mb-6 transition-colors duration-200 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
              Back to home
            </Link>
            
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="/img/logo.svg" 
                  alt="Taskify Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-black text-slate-800 dark:text-white font-heading tracking-tight">Taskify</span>
            </div>
            
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2 animate-slide-in tracking-tight">
              Welcome Back
            </h1>
            <p className="text-slate-600 dark:text-slate-300 animate-fade-in font-medium" style={{animationDelay: '0.2s'}}>
              Sign in to continue to your dashboard
            </p>
          </div>

          {/* Demo credentials */}
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-slate-50 dark:from-blue-900/20 dark:to-slate-900/20 rounded-xl border border-slate-200 dark:border-slate-700 animate-fade-in" style={{animationDelay: '0.4s'}}>
            <p className="text-sm text-slate-800 dark:text-slate-200 mb-3 font-semibold flex items-center">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>
              Demo Credentials (click to fill):
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => fillDemoCredentials('agent')}
                className="text-xs bg-gradient-to-r from-slate-500 to-slate-600 text-white px-3 py-2 rounded-lg hover:from-slate-600 hover:to-slate-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                🏢 Agent Demo
              </button>
              <button
                onClick={() => fillDemoCredentials('contractor')}
                className="text-xs bg-gradient-to-r from-blue-400 to-blue-500 text-white px-3 py-2 rounded-lg hover:from-blue-500 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                🔧 Contractor Demo
              </button>
            </div>
          </div>

          {/* Role selector */}
          <div className="mb-6 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-700 p-1 shadow-inner">
              <button
                type="button"
                onClick={() => handleInputChange('role', 'agent')}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 transform ${
                  formData.role === 'agent'
                    ? 'bg-white dark:bg-slate-600 text-slate-700 dark:text-blue-300 shadow-lg scale-105'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                🏢 Property Agent
              </button>
              <button
                type="button"
                onClick={() => handleInputChange('role', 'contractor')}
                className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all duration-300 transform ${
                  formData.role === 'contractor'
                    ? 'bg-white dark:bg-slate-600 text-slate-700 dark:text-blue-300 shadow-lg scale-105'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                🔧 Contractor
              </button>
            </div>
          </div>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in" style={{animationDelay: '0.8s'}}>
            {/* Email */}
            <div className="group">
              <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2 group-focus-within:text-slate-700 dark:group-focus-within:text-blue-300 transition-colors duration-200">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-slate-500 dark:group-focus-within:text-blue-400 transition-colors duration-200" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`input-field pl-10 transition-all duration-200 hover:border-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 dark:hover:border-blue-400 dark:focus:border-blue-400 dark:focus:ring-blue-400/20 ${errors.email ? 'border-red-500 focus:ring-red-500/20' : ''}`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 animate-slide-in">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2 group-focus-within:text-slate-700 dark:group-focus-within:text-blue-300 transition-colors duration-200">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-slate-500 dark:group-focus-within:text-blue-400 transition-colors duration-200" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`input-field pl-10 pr-10 transition-all duration-200 hover:border-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-500/20 dark:hover:border-blue-400 dark:focus:border-blue-400 dark:focus:ring-blue-400/20 ${errors.password ? 'border-red-500 focus:ring-red-500/20' : ''}`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-blue-400 transition-all duration-200 hover:scale-110"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 animate-slide-in font-medium">{errors.password}</p>
              )}
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center group cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500 transition-all duration-200"
                />
                <span className="ml-2 text-sm text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors duration-200 font-medium">Remember me</span>
              </label>
              <Link 
                href="#"
                className="text-sm text-slate-600 dark:text-blue-400 hover:text-slate-800 dark:hover:text-blue-300 hover:underline transition-all duration-200 transform hover:scale-105 font-semibold"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-4 rounded-xl text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg tracking-wide"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Signing in...
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </button>
          </form>

          {/* Social login */}
          <div className="mt-8 animate-fade-in" style={{animationDelay: '1s'}}>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white dark:bg-gray-800 text-slate-600 dark:text-slate-400 font-semibold">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="group flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 transform hover:scale-105 hover:shadow-md">
                <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="group flex items-center justify-center px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-200 transform hover:scale-105 hover:shadow-md">
                <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </button>
            </div>
          </div>

          {/* Sign up link */}
          <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400 animate-fade-in" style={{animationDelay: '1.2s'}}>
            Don't have an account?{' '}
            <Link 
              href={ROUTES.REGISTER}
              className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 hover:underline font-medium transition-all duration-200 transform hover:scale-105 inline-block"
            >
              Sign up for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}