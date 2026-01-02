'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Building2, Briefcase, Users, CheckCircle, Plus, TrendingUp, Calendar, MessageSquare, AlertTriangle, Activity } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { mockJobs, getJobsByAgentId } from '@/lib/mockData';
import { formatRelativeTime } from '@/lib/utils';
import MetricsCard from '@/components/agent/MetricsCard';
import JobCard from '@/components/shared/JobCard';
import EmptyState from '@/components/shared/EmptyState';

export default function AgentDashboard() {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const agentJobs = getJobsByAgentId(currentUser.id);
  
  const activeJobs = agentJobs.filter(job => ['open', 'assigned', 'in_progress'].includes(job.status));
  const urgentJobs = agentJobs.filter(job => job.priority === 'urgent').length;
  const completedThisMonth = agentJobs.filter(job => job.status === 'completed').length;

  const recentActivities = [
    {
      id: '1',
      type: 'application',
      message: 'Mike Rodriguez applied for kitchen faucet repair',
      time: '2024-01-12T11:15:00Z',
      icon: Users,
      color: 'text-slate-600 dark:text-blue-400',
    },
    {
      id: '2',
      type: 'completion',
      message: 'Electrical outlet repair has been completed',
      time: '2024-01-12T09:30:00Z',
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
    },
    {
      id: '3',
      type: 'message',
      message: 'New message from Lisa Chen about HVAC maintenance',
      time: '2024-01-11T16:45:00Z',
      icon: MessageSquare,
      color: 'text-slate-600 dark:text-purple-400',
    },
    {
      id: '4',
      type: 'payment',
      message: 'Payment received for door hinge repair',
      time: '2024-01-11T14:20:00Z',
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900 dark:text-white font-heading tracking-tight">
                Welcome back, {currentUser.name.split(' ')[0]}! 👋
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-1 font-medium">
                Here's what's happening with your properties today.
              </p>
            </div>
            <Link
              href="/agent/jobs/post"
              className="bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg tracking-wide flex items-center space-x-2 border border-slate-500/50"
            >
              <Plus className="w-5 h-5" />
              <span>Post New Job</span>
            </Link>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricsCard
            title="Total Jobs"
            value={agentJobs.length}
            icon={<Briefcase className="w-6 h-6 text-slate-600 dark:text-blue-400" />}
          />
          <MetricsCard
            title="Active Jobs"
            value={activeJobs.length}
            icon={<Activity className="w-6 h-6 text-blue-500 dark:text-blue-400" />}
          />
          <MetricsCard
            title="Urgent Jobs"
            value={urgentJobs}
            icon={<AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />}
          />
          <MetricsCard
            title="Completed This Month"
            value={completedThisMonth}
            icon={<CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />}
          />
        </div>

        {/* Main Content - Jobs Only */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Active Jobs
                </h2>
                <Link
                  href="/agent/jobs"
                  className="text-slate-600 dark:text-blue-400 hover:text-slate-800 dark:hover:text-blue-300 hover:underline text-sm font-semibold transition-colors duration-200"
                >
                  View all jobs
                </Link>
              </div>
              
              {activeJobs.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {activeJobs.slice(0, 6).map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<Briefcase className="w-16 h-16" />}
                  title="No active jobs"
                  description="Post your first job to connect with contractors"
                  action={
                    <Link href="/agent/jobs/post" className="bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-lg tracking-wide">
                      Post Job
                    </Link>
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}