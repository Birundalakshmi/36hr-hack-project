'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, User, Building, Wrench, Sun, Moon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ROUTES, ISSUE_TYPES, CERTIFICATIONS } from '@/lib/constants';
import { IssueType } from '@/lib/types';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') as 'agent' | 'contractor' || 'agent';
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Role selection
    role: initialRole,
    
    // Step 2: Basic info
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    
    // Step 3: Role-specific info
    // Agent fields
    company: '',
    properties_managed: 0,
    
    // Contractor fields
    specialties: [] as IssueType[],
    years_experience: 0,
    certifications: [] as string[],
    hourly_rate: 0,
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { register, isLoading } = useAuth();
  const { showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const steps = [
    { number: 1, title: 'Choose Role', icon: User },
    { number: 2, title: 'Basic Info', icon: User },
    { number: 3, title: 'Details', icon: formData.role === 'agent' ? Building : Wrench },
    { number: 4, title: 'Complete', icon: Check },
  ];

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    
    if (step === 2) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.email.trim()) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
      if (!formData.password) newErrors.password = 'Password is required';
      else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    }
    
    if (step === 3) {
      if (formData.role === 'agent') {
        if (!formData.company.trim()) newErrors.company = 'Company name is required';
        if (formData.properties_managed < 1) newErrors.properties_managed = 'Must manage at least 1 property';
      } else {
        if (formData.specialties.length === 0) newErrors.specialties = 'Select at least one specialty';
        if (formData.years_experience < 1) newErrors.years_experience = 'Experience must be at least 1 year';
        if (formData.hourly_rate < 10) newErrors.hourly_rate = 'Hourly rate must be at least $10';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSpecialtyToggle = (specialty: IssueType) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...prev.specialties, specialty]
    }));
  };

  const handleCertificationToggle = (certification: string) => {
    setFormData(prev => ({
      ...prev,
      certifications: prev.certifications.includes(certification)
        ? prev.certifications.filter(c => c !== certification)
        : [...prev.certifications, certification]
    }));
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;
    
    const success = await register(formData);
    
    if (success) {
      setShowSuccess(true);
      showToast('Account created successfully!', 'success');
      
      // Redirect after showing success animation
      setTimeout(() => {
        const dashboardRoute = formData.role === 'agent' 
          ? ROUTES.AGENT_DASHBOARD 
          : ROUTES.CONTRACTOR_DASHBOARD;
        router.push(dashboardRoute);
      }, 2000);
    } else {
      showToast('Registration failed. Please try again.', 'error');
    }
  };

  // Success animation component
  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-in">
            <Check className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to Taskify!
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Your account has been created successfully. Redirecting to your dashboard...
          </p>
          <LoadingSpinner className="mx-auto mt-4" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-slate-300 rounded-full mix-blend-multiply filter blur-2xl opacity-10 animate-pulse"></div>
      </div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          {/* Theme Toggle */}
          <div className="flex justify-between items-start mb-6">
            <Link 
              href="/"
              className="inline-flex items-center text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors duration-200 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
              Back to home
            </Link>
            
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200 transform hover:scale-110"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          </div>
          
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
          
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
            Create your account
          </h1>
          <p className="text-slate-600 dark:text-slate-300 font-medium">
            Join thousands of property professionals
          </p>
        </div>

        {/* Progress stepper */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                  currentStep >= step.number
                    ? 'bg-slate-600 border-slate-600 text-white'
                    : 'border-slate-300 dark:border-slate-600 text-slate-400 dark:text-slate-500'
                }`}>
                  {currentStep > step.number ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-full h-0.5 mx-4 transition-colors ${
                    currentStep > step.number
                      ? 'bg-primary-600'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            {steps.map(step => (
              <div key={step.number} className="text-xs text-gray-600 dark:text-gray-400">
                {step.title}
              </div>
            ))}
          </div>
        </div>

        {/* Form content */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-white/20 dark:border-gray-700/50">
          {/* Step 1: Role Selection */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  What describes you best?
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Choose your role to get started
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <button
                  onClick={() => handleInputChange('role', 'agent')}
                  className={`p-6 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-105 hover:shadow-lg ${
                    formData.role === 'agent'
                      ? 'border-slate-600 bg-blue-50 dark:bg-slate-900/20 shadow-lg scale-105'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Building className="w-12 h-12 text-slate-600 dark:text-blue-400 mb-4 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Property Agent
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
                    I manage properties and need to hire contractors for maintenance and repairs
                  </p>
                </button>
                
                <button
                  onClick={() => handleInputChange('role', 'contractor')}
                  className={`p-6 rounded-xl border-2 transition-all duration-300 text-left transform hover:scale-105 hover:shadow-lg ${
                    formData.role === 'contractor'
                      ? 'border-slate-600 bg-blue-50 dark:bg-slate-900/20 shadow-lg scale-105'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Wrench className="w-12 h-12 text-slate-600 dark:text-blue-400 mb-4 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Contractor
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm font-medium">
                    I provide maintenance and repair services for properties
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Basic Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Tell us about yourself
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  We'll need some basic information to set up your account
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="Enter your email address"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Password *
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className={`input-field ${errors.password ? 'border-red-500' : ''}`}
                    placeholder="Create a password"
                  />
                  {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`input-field ${errors.confirmPassword ? 'border-red-500' : ''}`}
                    placeholder="Confirm your password"
                  />
                  {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Role-specific Information */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {formData.role === 'agent' ? 'Company Details' : 'Professional Details'}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {formData.role === 'agent' 
                    ? 'Tell us about your property management business'
                    : 'Share your expertise and experience'
                  }
                </p>
              </div>
              
              {formData.role === 'agent' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className={`input-field ${errors.company ? 'border-red-500' : ''}`}
                      placeholder="Enter your company name"
                    />
                    {errors.company && <p className="mt-1 text-sm text-red-600">{errors.company}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Number of Properties Managed *
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.properties_managed}
                      onChange={(e) => handleInputChange('properties_managed', parseInt(e.target.value) || 0)}
                      className={`input-field ${errors.properties_managed ? 'border-red-500' : ''}`}
                      placeholder="e.g., 25"
                    />
                    {errors.properties_managed && <p className="mt-1 text-sm text-red-600">{errors.properties_managed}</p>}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Specialties * (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {ISSUE_TYPES.map(type => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => handleSpecialtyToggle(type.value as IssueType)}
                          className={`p-3 rounded-lg border-2 transition-all duration-300 text-center transform hover:scale-110 hover:shadow-md ${
                            formData.specialties.includes(type.value as IssueType)
                              ? 'border-slate-600 bg-blue-50 dark:bg-slate-900/20 shadow-md scale-105'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-2xl mb-1">{type.icon}</div>
                          <div className="text-xs font-medium">{type.label}</div>
                        </button>
                      ))}
                    </div>
                    {errors.specialties && <p className="mt-1 text-sm text-red-600">{errors.specialties}</p>}
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Years of Experience *
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={formData.years_experience}
                        onChange={(e) => handleInputChange('years_experience', parseInt(e.target.value) || 0)}
                        className={`input-field ${errors.years_experience ? 'border-red-500' : ''}`}
                        placeholder="e.g., 5"
                      />
                      {errors.years_experience && <p className="mt-1 text-sm text-red-600">{errors.years_experience}</p>}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Hourly Rate (USD) *
                      </label>
                      <input
                        type="number"
                        min="10"
                        value={formData.hourly_rate}
                        onChange={(e) => handleInputChange('hourly_rate', parseInt(e.target.value) || 0)}
                        className={`input-field ${errors.hourly_rate ? 'border-red-500' : ''}`}
                        placeholder="e.g., 75"
                      />
                      {errors.hourly_rate && <p className="mt-1 text-sm text-red-600">{errors.hourly_rate}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Certifications (Optional)
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {CERTIFICATIONS.map(cert => (
                        <label key={cert} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.certifications.includes(cert)}
                            onChange={() => handleCertificationToggle(cert)}
                            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                          />
                          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{cert}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="group px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-md"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
              Back
            </button>
            
            {currentStep < 3 ? (
              <button
                onClick={handleNext}
                className="group px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-xl font-bold flex items-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg tracking-wide"
              >
                Next
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="group px-6 py-3 bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg tracking-wide"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <Check className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform duration-200" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Sign in link */}
        <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400 font-medium">
          Already have an account?{' '}
          <Link 
            href={ROUTES.LOGIN}
            className="text-slate-600 dark:text-blue-400 hover:text-slate-800 dark:hover:text-blue-300 hover:underline font-semibold transition-all duration-200 transform hover:scale-105 inline-block"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}