'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { mockApplications, getJobById, getPropertyById } from '@/lib/mockData';
import { formatCurrency, formatRelativeTime } from '@/lib/utils';
import StatusBadge from '@/components/shared/StatusBadge';
import EmptyState from '@/components/shared/EmptyState';

export default function ApplicationsPage() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');

  if (!currentUser) return null;

  const contractorApplications = mockApplications.filter(app => app.contractor_id === currentUser.id);
  const applications = activeTab === 'all' ? contractorApplications : contractorApplications.filter(app => app.status === activeTab);

  const tabs = [
    { key: 'all' as const, label: 'All', count: contractorApplications.length, icon: Eye },
    { key: 'pending' as const, label: 'Pending', count: contractorApplications.filter(a => a.status === 'pending').length, icon: Clock },
    { key: 'accepted' as const, label: 'Accepted', count: contractorApplications.filter(a => a.status === 'accepted').length, icon: CheckCircle },
    { key: 'rejected' as const, label: 'Rejected', count: contractorApplications.filter(a => a.status === 'rejected').length, icon: XCircle },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
          My Applications
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track your job applications and responses
        </p>
      </div>

      {/* Tabs */}
      <div className="card p-1">
        <div className="flex space-x-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
                activeTab === tab.key
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label} ({tab.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      {applications.length > 0 ? (
        <div className="space-y-4">
          {applications.map(application => {
            const job = getJobById(application.job_id);
            const property = job ? getPropertyById(job.property_id) : null;
            
            if (!job || !property) return null;

            return (
              <div key={application.id} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">
                      {job.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                      {property.address}, {property.city}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Applied {formatRelativeTime(application.submitted_date)}</span>
                      <span>•</span>
                      <span>Budget: {formatCurrency(job.budget_min)} - {formatCurrency(job.budget_max)}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <StatusBadge 
                      status={application.status === 'pending' ? 'open' : application.status === 'accepted' ? 'assigned' : 'cancelled'} 
                    />
                    <StatusBadge priority={job.priority} />
                  </div>
                </div>

                {/* Application Details */}
                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-4">
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Your Bid:</span>
                      <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(application.bid_amount)}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Start Date:</span>
                      <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                        {new Date(application.availability_start).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                      <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                        {application.estimated_completion_days} days
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cover Message */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Cover Message:</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    {application.cover_message}
                  </p>
                </div>

                {/* Quote Breakdown */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Quote Breakdown:</h4>
                  <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    {application.quote_breakdown.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          {item.description} ({item.quantity}x)
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formatCurrency(item.total)}
                        </span>
                      </div>
                    ))}
                    <div className="border-t border-gray-200 dark:border-gray-600 mt-2 pt-2 flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>{formatCurrency(application.bid_amount)}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Link 
                    href={`/contractor/jobs/${job.id}`}
                    className="btn-outline text-sm"
                  >
                    View Job Details
                  </Link>
                  {application.status === 'pending' && (
                    <>
                      <Link 
                        href={`/contractor/applications/edit?id=${application.id}`}
                        className="btn-secondary text-sm"
                      >
                        Edit Application
                      </Link>
                      <button
                        onClick={() => {
                          const index = mockApplications.findIndex(app => app.id === application.id);
                          if (index > -1) {
                            mockApplications.splice(index, 1);
                            showToast('Application deleted successfully', 'success');
                            window.location.reload();
                          }
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </>
                  )}
                  {application.status === 'accepted' && (
                    <Link 
                      href="/contractor/jobs/active"
                      className="btn-primary text-sm"
                    >
                      View Active Job
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState
          title="No applications found"
          description={activeTab === 'all' ? "You haven't applied to any jobs yet" : `No ${activeTab} applications`}
          action={
            <Link href="/contractor/jobs/browse" className="btn-primary">
              Browse Available Jobs
            </Link>
          }
        />
      )}
    </div>
  );
}