'use client';

import { useParams } from 'next/navigation';
import { getJobById, getApplicationsByJobId, getUserById } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

export default function JobApplicationsPage() {
  const params = useParams();
  const jobId = params.id as string;
  const job = getJobById(jobId);
  const applications = getApplicationsByJobId(jobId);
  
  if (!job) {
    return <div>Job not found</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Job Applications</h1>
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">{job.title}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{job.description}</p>
        <p className="font-medium">Budget: {formatCurrency(job.budget_min)} - {formatCurrency(job.budget_max)}</p>
      </div>
      
      <div className="space-y-4">
        {applications.map(app => {
          const contractor = getUserById(app.contractor_id);
          return (
            <div key={app.id} className="card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img src={contractor?.avatar} alt={contractor?.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h3 className="font-semibold">{contractor?.name}</h3>
                    <p className="text-sm text-gray-600">Bid: {formatCurrency(app.bid_amount)}</p>
                  </div>
                </div>
                <button className="btn-primary">Accept</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}