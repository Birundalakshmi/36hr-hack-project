'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { getPropertiesByAgentId, mockJobs } from '@/lib/mockData';
import { ISSUE_TYPES, PRIORITY_LEVELS } from '@/lib/constants';
import { IssueType, PriorityLevel, Job } from '@/lib/types';

export default function PostJobPage() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    property_id: '',
    property_name: '',
    property_address: '',
    title: '',
    description: '',
    issue_type: 'general' as IssueType,
    priority: 'normal' as PriorityLevel,
    budget_min: 100,
    budget_max: 500,
    preferred_start_date: '',
    estimated_duration_hours: 4,
    images: [] as string[],
  });

  if (!currentUser) return null;

  const properties = getPropertiesByAgentId(currentUser.id);

  const handleSubmit = () => {
    // Create new job object
    const newJob: Job = {
      id: `job-${Date.now()}`,
      property_id: 'prop-1', // Use existing property
      agent_id: currentUser.id,
      title: formData.title,
      description: formData.description,
      issue_type: formData.issue_type,
      priority: formData.priority,
      status: 'open',
      budget_min: formData.budget_min,
      budget_max: formData.budget_max,
      preferred_start_date: formData.preferred_start_date,
      estimated_duration_hours: formData.estimated_duration_hours,
      posted_date: new Date().toISOString(),
      urgency_score: formData.priority === 'urgent' ? 85 : formData.priority === 'high' ? 70 : formData.priority === 'normal' ? 35 : 15,
      images: formData.images,
      distance_km: Math.random() * 10 + 1
    };

    // Add to mock data (frontend-only)
    mockJobs.unshift(newJob);
    
    showToast('Job posted successfully!', 'success');
    router.push('/agent/jobs');
  };

  const steps = [
    { number: 1, title: 'Property' },
    { number: 2, title: 'Details' },
    { number: 3, title: 'Budget' },
    { number: 4, title: 'Review' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Post New Job
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Connect with trusted contractors
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              currentStep >= step.number
                ? 'bg-primary-600 border-primary-600 text-white'
                : 'border-gray-300 text-gray-400'
            }`}>
              {currentStep > step.number ? <Check className="w-5 h-5" /> : step.number}
            </div>
            {index < steps.length - 1 && (
              <div className={`w-full h-0.5 mx-4 ${
                currentStep > step.number ? 'bg-primary-600' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>

      <div className="card p-8">
        {/* Step 1: Property Selection */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Property Information</h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Property Name</label>
                <input
                  type="text"
                  value={formData.property_name}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    property_name: e.target.value
                  }))}
                  className="input-field"
                  placeholder="e.g., Downtown Apartment Complex"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Address</label>
                <input
                  type="text"
                  value={formData.property_address}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    property_address: e.target.value
                  }))}
                  className="input-field"
                  placeholder="e.g., 123 Main St, City, State 12345"
                  required
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Job Details */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Job Details</h2>
            
            <div>
              <label className="block text-sm font-medium mb-2">Issue Type</label>
              <div className="grid grid-cols-4 gap-3">
                {ISSUE_TYPES.map(type => (
                  <button
                    key={type.value}
                    onClick={() => setFormData(prev => ({ ...prev, issue_type: type.value as IssueType }))}
                    className={`p-3 border-2 rounded-lg text-center ${
                      formData.issue_type === type.value
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{type.icon}</div>
                    <div className="text-xs">{type.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Job Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="input-field"
                placeholder="e.g., Fix leaking kitchen faucet"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="input-field h-32"
                placeholder="Describe the issue in detail..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Priority</label>
              <div className="flex space-x-3">
                {PRIORITY_LEVELS.map(level => (
                  <button
                    key={level.value}
                    onClick={() => setFormData(prev => ({ ...prev, priority: level.value as PriorityLevel }))}
                    className={`px-4 py-2 border-2 rounded-lg ${
                      formData.priority === level.value
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Images (Optional)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    files.forEach(file => {
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        const result = e.target?.result as string;
                        setFormData(prev => ({ ...prev, images: [...prev.images, result] }));
                      };
                      reader.readAsDataURL(file);
                    });
                  }}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <div className="text-gray-400 mb-2">📷</div>
                  <p className="text-sm text-gray-600">Click to upload images</p>
                  <p className="text-xs text-gray-400">PNG, JPG up to 10MB each</p>
                </label>
              </div>
              {formData.images.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {formData.images.map((image, index) => (
                    <div key={index} className="relative">
                      <img src={image} alt={`Upload ${index + 1}`} className="w-full h-20 object-cover rounded" />
                      <button
                        onClick={() => setFormData(prev => ({
                          ...prev,
                          images: prev.images.filter((_, i) => i !== index)
                        }))}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Budget */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Budget & Timeline</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Minimum Budget</label>
                <input
                  type="number"
                  value={formData.budget_min}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget_min: parseInt(e.target.value) }))}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Maximum Budget</label>
                <input
                  type="number"
                  value={formData.budget_max}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget_max: parseInt(e.target.value) }))}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Preferred Start Date</label>
              <input
                type="date"
                value={formData.preferred_start_date}
                onChange={(e) => setFormData(prev => ({ ...prev, preferred_start_date: e.target.value }))}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Estimated Duration (hours)</label>
              <input
                type="number"
                value={formData.estimated_duration_hours}
                onChange={(e) => setFormData(prev => ({ ...prev, estimated_duration_hours: parseInt(e.target.value) }))}
                className="input-field"
                min="1"
                required
              />
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Review & Post</h2>
            <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg space-y-4">
              <div><strong>Property:</strong> {formData.property_name || 'Selected property'}</div>
              <div><strong>Address:</strong> {formData.property_address || 'Property address'}</div>
              <div><strong>Title:</strong> {formData.title}</div>
              <div><strong>Type:</strong> {formData.issue_type}</div>
              <div><strong>Priority:</strong> {formData.priority}</div>
              <div><strong>Budget:</strong> ₹{formData.budget_min} - ₹{formData.budget_max}</div>
              <div><strong>Description:</strong> {formData.description}</div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-6 border-t">
          {currentStep > 1 ? (
            <button
              onClick={() => setCurrentStep(prev => Math.max(prev - 1, 1))}
              className="btn-outline"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
          ) : (
            <div></div>
          )}
          
          {currentStep < 4 ? (
            <button
              onClick={() => {
                // Validation for each step
                if (currentStep === 1 && (!formData.property_name || !formData.property_address)) {
                  showToast('Please fill in all property fields', 'error');
                  return;
                }
                if (currentStep === 2 && (!formData.title || !formData.description)) {
                  showToast('Please fill in all job details', 'error');
                  return;
                }
                if (currentStep === 3 && (!formData.preferred_start_date || formData.budget_min <= 0 || formData.budget_max <= 0)) {
                  showToast('Please fill in all budget and timeline fields', 'error');
                  return;
                }
                setCurrentStep(prev => prev + 1);
              }}
              className="btn-primary"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button 
              onClick={() => {
                // Final validation before posting
                if (!formData.property_name || !formData.property_address || !formData.title || !formData.description || !formData.preferred_start_date || formData.budget_min <= 0 || formData.budget_max <= 0 || formData.estimated_duration_hours <= 0) {
                  showToast('Please fill in all required fields', 'error');
                  return;
                }
                handleSubmit();
              }}
              className="btn-primary"
            >
              Post Job
              <Check className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}