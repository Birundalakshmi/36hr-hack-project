'use client';

import Link from 'next/link';
import { Briefcase, FileText, IndianRupee, TrendingUp, Search, Eye } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { mockJobs, mockApplications } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';
import MetricsCard from '@/components/agent/MetricsCard';
import JobCard from '@/components/shared/JobCard';

export default function ContractorDashboard() {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const availableJobs = mockJobs.filter(job => job.status === 'open').slice(0, 3);
  const activeJobs = mockJobs.filter(job => 
    job.assigned_contractor_id === currentUser.id && 
    ['assigned', 'in_progress'].includes(job.status)
  );
  const completedJobs = mockJobs.filter(job => 
    job.assigned_contractor_id === currentUser.id && 
    job.status === 'completed'
  );
  const pendingApplications = mockApplications.filter(app => 
    app.contractor_id === currentUser.id && 
    app.status === 'pending'
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
                Welcome back, {currentUser.name.split(' ')[0]}! 👋
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Ready to take on new projects today?
              </p>
            </div>
            <Link
              href="/contractor/jobs/browse"
              className="btn-primary flex items-center space-x-2 shadow-lg border border-blue-500/50"
            >
              <Search className="w-5 h-5" />
              <span>Browse Jobs</span>
            </Link>
          </div>
        </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricsCard
          title="Active Jobs"
          value={activeJobs.length}
          icon={<Briefcase className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />}
        />
        <MetricsCard
          title="Applications Pending"
          value={pendingApplications.length}
          icon={<FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />}
        />
        <MetricsCard
          title="Jobs Completed"
          value={completedJobs.length}
          icon={<TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />}
        />
        <MetricsCard
          title="Total Earnings"
          value={formatCurrency(currentUser.total_earnings || 0)}
          icon={<IndianRupee className="w-6 h-6 text-primary-600 dark:text-primary-400" />}
        />
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Available Jobs */}
        <div className="lg:col-span-2">
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                New Job Opportunities
              </h2>
              <Link
                href="/contractor/jobs/browse"
                className="text-primary-600 dark:text-primary-400 hover:underline text-sm font-medium"
              >
                View all jobs
              </Link>
            </div>
            
            <div className="space-y-4">
              {availableJobs.map(job => (
                <JobCard 
                  key={job.id} 
                  job={{...job, images: []}} 
                  showContractor={false}
                  userRole="contractor"
                  className="hover:shadow-md transition-shadow"
                  fromPage="dashboard"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Active Jobs */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Active Jobs
            </h3>
            {activeJobs.length > 0 ? (
              <div className="space-y-3">
                {activeJobs.map(job => (
                  <div key={job.id} className="p-3 bg-gray-50/80 dark:bg-gray-700/80 rounded-lg border border-gray-200/50 dark:border-gray-600/50 shadow-sm">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      {job.title}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      Status: {job.status.replace('_', ' ')}
                    </p>
                    <Link
                      href={`/contractor/jobs/active`}
                      className="text-primary-600 dark:text-primary-400 hover:underline text-xs"
                    >
                      View details
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                No active jobs at the moment
              </p>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Your Performance
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 text-sm">Rating</span>
                <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                  {currentUser.rating ? `${currentUser.rating}⭐` : 'No rating yet'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 text-sm">Experience</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {currentUser.years_experience ? `${currentUser.years_experience} years` : 'Not specified'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 text-sm">Hourly Rate</span>
                <span className="font-semibold text-green-600 dark:text-green-400">
                  {currentUser.hourly_rate ? `₹${currentUser.hourly_rate}/hr` : 'Not set'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 text-sm">Specialties</span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {currentUser.specialties?.length || 0}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link
                href="/contractor/jobs/browse"
                className="block w-full btn-primary text-center py-2 shadow-md border border-blue-500/50"
              >
                Browse New Jobs
              </Link>
              <Link
                href="/contractor/applications"
                className="block w-full btn-outline text-center py-2 shadow-md border-2"
              >
                View Applications
              </Link>
              <Link
                href="/contractor/jobs/active"
                className="block w-full btn-outline text-center py-2 shadow-md border-2"
              >
                Active Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}