'use client';

import { useParams, useSearchParams } from 'next/navigation';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';
import { getJobById, mockApplications } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';
import JobCard from '@/components/shared/JobCard';
import { useRouter } from 'next/navigation';

export default function ContractorJobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { currentUser } = useAuth();
  const searchParams = useSearchParams();
  const jobId = params.id as string;
  const job = getJobById(jobId);
  const fromBrowse = searchParams.get('from') === 'browse';
  
  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-white/50 dark:border-slate-700/50 p-8">
          <p className="text-slate-600 dark:text-slate-400">Job not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-700/50 shadow-lg px-8 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">Job Details</h1>
          <button
            onClick={() => router.back()}
            className="flex items-center px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg border border-slate-200/50 dark:border-slate-600/50 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {/* Job Card with Enhanced Styling */}
        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-white/30 dark:border-slate-700/30 overflow-hidden">
          <JobCard job={job} showContractor={false} showActions={false} className="border-0 shadow-none bg-transparent" />
        </div>
        
        {/* Action Card - Only show if from browse jobs or dashboard */}
        {(fromBrowse || searchParams.get('from') === 'dashboard') && (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-lg border-2 border-blue-400/50">
              <Send className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Ready to Apply?</h3>
            <p className="text-slate-600 dark:text-slate-400">Submit your application for this job opportunity</p>
            <button 
              onClick={() => {
                if (!currentUser) return;
                
                // Create new application
                const newApplication = {
                  id: `app-${Date.now()}`,
                  job_id: jobId,
                  contractor_id: currentUser.id,
                  bid_amount: 0,
                  quote_breakdown: [],
                  availability_start: new Date().toISOString().split('T')[0],
                  estimated_completion_days: 1,
                  cover_message: '',
                  submitted_date: new Date().toISOString(),
                  status: 'pending'
                };
                
                // Add to mock applications
                mockApplications.push(newApplication);
                
                // Navigate to applications page
                router.push('/contractor/applications');
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl border border-blue-500/50 flex items-center justify-center space-x-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Apply for this Job</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}