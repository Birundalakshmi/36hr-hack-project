'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Filter } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getJobsByAgentId } from '@/lib/mockData';
import { JobStatus } from '@/lib/types';
import JobCard from '@/components/shared/JobCard';
import EmptyState from '@/components/shared/EmptyState';

export default function JobsPage() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<JobStatus | 'all'>('all');
  
  if (!currentUser) return null;

  const allJobs = getJobsByAgentId(currentUser.id);
  const jobs = activeTab === 'all' ? allJobs : allJobs.filter(job => job.status === activeTab);

  const tabs = [
    { key: 'all' as const, label: 'All', count: allJobs.length },
    { key: 'open' as const, label: 'Open', count: allJobs.filter(j => j.status === 'open').length },
    { key: 'assigned' as const, label: 'Assigned', count: allJobs.filter(j => j.status === 'assigned').length },
    { key: 'in_progress' as const, label: 'In Progress', count: allJobs.filter(j => j.status === 'in_progress').length },
    { key: 'completed' as const, label: 'Completed', count: allJobs.filter(j => j.status === 'completed').length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Jobs
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your maintenance requests
          </p>
        </div>
        <Link href="/agent/jobs/post" className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Post Job</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="card p-1">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {jobs.length > 0 ? (
        <div className="grid lg:grid-cols-2 gap-6">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No jobs found"
          description="Post your first job to connect with contractors"
          action={
            <Link href="/agent/jobs/post" className="btn-primary">
              Post Job
            </Link>
          }
        />
      )}
    </div>
  );
}