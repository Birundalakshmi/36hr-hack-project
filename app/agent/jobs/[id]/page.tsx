'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Edit, Share, X, MapPin, Calendar, IndianRupee, Star, CheckCircle, Clock, User, Send, Zap, TrendingUp, Award } from 'lucide-react';
import { getJobById, getPropertyById, getUserById, cancelJobById } from '@/lib/mockData';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';

const mockContractors = [
  { id: '1', name: 'Mike Rodriguez', profession: 'Plumber', rating: 4.9, match: 95, avatar: 'MR' },
  { id: '2', name: 'Sarah Chen', profession: 'Electrician', rating: 4.8, match: 88, avatar: 'SC' },
  { id: '3', name: 'David Wilson', profession: 'Handyman', rating: 4.7, match: 82, avatar: 'DW' }
];

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.id as string;
  const job = getJobById(jobId);
  const property = job ? getPropertyById(job.property_id) : null;
  const contractor = job?.assigned_contractor_id ? getUserById(job.assigned_contractor_id) : null;
  const [activeTab, setActiveTab] = useState('overview');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  
  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        id: messages.length + 1,
        sender: 'agent',
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: 'A'
      }]);
      setMessage('');
    }
  };
  
  if (!job || !property) {
    return <div>Job not found</div>;
  }

  const statusSteps = [
    { key: 'open', label: 'Open', description: 'Job posted', completed: true },
    { key: 'assigned', label: 'Assigned', description: 'Contractor assigned', completed: ['assigned', 'in_progress', 'completed'].includes(job.status) },
    { key: 'in_progress', label: 'In Progress', description: 'Work ongoing', completed: ['in_progress', 'completed'].includes(job.status) },
    { key: 'completed', label: 'Completed', description: 'Work done', completed: job.status === 'completed' },
    { key: 'paid', label: 'Paid', description: 'Invoice paid', completed: false }
  ];

  const currentStepIndex = statusSteps.findIndex(step => step.key === job.status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-700/50 px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">Job Details</h1>
          </div>
          <button
            onClick={() => router.back()}
            className="flex items-center px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Job Summary Card */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-white/50 dark:border-slate-700/50 p-8 mb-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-indigo-600/5 dark:from-blue-400/5 dark:to-indigo-400/5" />
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full blur-xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-full blur-xl" />
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent mb-4">{job.title}</h2>
              <div className="flex items-center gap-6 text-slate-600 dark:text-slate-400 mb-4">
                <div className="flex items-center bg-white/50 dark:bg-slate-700/50 px-3 py-2 rounded-lg border border-blue-200/50 dark:border-slate-600/50 shadow-sm">
                  <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                  <span>{property.address}</span>
                </div>
                <div className="flex items-center bg-white/50 dark:bg-slate-700/50 px-3 py-2 rounded-lg border border-green-200/50 dark:border-slate-600/50 shadow-sm">
                  <Calendar className="w-4 h-4 mr-2 text-green-600" />
                  <span>Posted {formatRelativeTime(job.posted_date)}</span>
                </div>
              </div>
              {job.priority === 'urgent' && (
                <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full text-sm font-medium shadow-lg border border-red-300/50 animate-pulse">
                  <Zap className="w-4 h-4 mr-2" />
                  URGENT
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {formatCurrency(job.budget_min)} - {formatCurrency(job.budget_max)}
              </div>
              <div className="text-slate-500 dark:text-slate-400 text-sm mt-1 flex items-center justify-end">
                <IndianRupee className="w-4 h-4 mr-1" />
                Budget Range
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 mb-6 overflow-hidden">
          <div className="flex">
            {['overview', 'applications', 'invoice'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 text-sm font-medium capitalize transition-all relative ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg border-b-2 border-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50 border-b border-slate-200/50 dark:border-slate-600/50'
                }`}
              >
                {activeTab === tab && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-10" />
                )}
                <span className="relative">{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Description */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-3" />
                    Description
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{job.description}</p>
                </div>

                {/* Property Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-700/50 dark:to-slate-600/50 rounded-xl p-4 border-2 border-blue-200/70 dark:border-slate-600/70 shadow-lg">
                    <h4 className="font-medium text-slate-900 dark:text-white mb-2 flex items-center">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2" />
                      Property Name
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">{property.name}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-slate-700/50 dark:to-slate-600/50 rounded-xl p-4 border-2 border-green-200/70 dark:border-slate-600/70 shadow-lg">
                    <h4 className="font-medium text-slate-900 dark:text-white mb-2 flex items-center">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-2" />
                      Address
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">{property.address}</p>
                  </div>
                </div>

                {/* Smart Suggestions */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                    Smart Suggestions
                  </h3>
                  <div className="space-y-4">
                    {mockContractors.map((contractor, index) => (
                      <div key={contractor.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-white/70 to-slate-50/70 dark:from-slate-700/70 dark:to-slate-600/70 rounded-xl border-2 border-white/50 dark:border-slate-600/50 hover:shadow-xl transition-all shadow-lg hover:border-blue-200/70 dark:hover:border-slate-500/70">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-3">
                            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 w-8 h-8 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-slate-600 dark:to-slate-500 rounded-full flex items-center justify-center border-2 border-blue-200/70 dark:border-slate-500/70 shadow-md">
                              #{index + 1}
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-medium text-sm shadow-xl border-2 border-blue-400/70">
                              {contractor.avatar}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-900 dark:text-white">{contractor.name}</h4>
                            <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
                              <span>{contractor.profession}</span>
                              <div className="flex items-center bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded-full border-2 border-yellow-200/70 dark:border-yellow-700/70 shadow-md">
                                <Star className="w-3 h-3 text-yellow-500 mr-1" />
                                <span className="text-yellow-700 dark:text-yellow-300">{contractor.rating}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className={`px-4 py-2 rounded-full text-xs font-medium flex items-center shadow-lg border-2 ${
                          contractor.match >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-400/70' :
                          contractor.match >= 80 ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-yellow-400/70' :
                          'bg-gradient-to-r from-slate-400 to-slate-500 text-white border-slate-300/70'
                        }`}>
                          <Award className="w-3 h-3 mr-1" />
                          {contractor.match}% match
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'applications' && (
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Applications</h3>
                <p className="text-slate-600 dark:text-slate-400">No applications yet.</p>
              </div>
            )}



            {activeTab === 'invoice' && (
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Invoice</h3>
                <p className="text-slate-600 dark:text-slate-400">No invoice generated yet.</p>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Job Status */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Job Status</h3>
              <div className="space-y-4">
                {statusSteps.map((step, index) => (
                  <div key={step.key} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium shadow-md border-2 ${
                      index <= currentStepIndex
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-400/70'
                        : 'bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-400 border-slate-300/70 dark:border-slate-500/70'
                    }`}>
                      {step.completed ? <CheckCircle className="w-3 h-3" /> : index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-medium ${
                        index <= currentStepIndex
                          ? 'text-slate-900 dark:text-white'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}>
                        {step.label}
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Invoice Section */}
            {activeTab === 'invoice' && (
              <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Invoice</h3>
                <p className="text-slate-600 dark:text-slate-400">No invoice generated yet.</p>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => {
                    console.log('Edit job clicked');
                    router.push(`/agent/jobs/edit/${jobId}`);
                  }}
                  className="w-full flex items-center justify-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors shadow-md border border-slate-300/50 dark:border-slate-600/50"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Job
                </button>
                <button 
                  onClick={() => {
                    console.log('Share job clicked');
                    if (navigator.share) {
                      navigator.share({title: job.title, text: job.description, url: window.location.href});
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Job link copied to clipboard!');
                    }
                  }}
                  className="w-full flex items-center justify-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors shadow-md border border-slate-300/50 dark:border-slate-600/50"
                >
                  <Share className="w-4 h-4 mr-2" />
                  Share Job
                </button>
                <button 
                  onClick={() => {
                    console.log('Cancel job clicked');
                    if(confirm('Are you sure you want to cancel this job? This action cannot be undone.')) {
                      const success = cancelJobById(jobId);
                      if (success) {
                        alert('Job cancelled successfully!');
                        router.push('/agent/jobs');
                      } else {
                        alert('Failed to cancel job. Please try again.');
                      }
                    }
                  }}
                  className="w-full flex items-center justify-center px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors shadow-md border border-red-300/50 dark:border-red-700/50"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel Job
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}