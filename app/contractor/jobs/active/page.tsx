'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, CheckCircle, AlertCircle, X, MapPin, Calendar, IndianRupee } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { mockJobs, mockProperties, mockUsers } from '@/lib/mockData';
import { JobStatus, Job } from '@/lib/types';
import JobCard from '@/components/shared/JobCard';
import EmptyState from '@/components/shared/EmptyState';

export default function ActiveJobsPage() {
  const { currentUser } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<JobStatus | 'all'>('all');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleGenerateInvoice = async (job: Job) => {
    const { jsPDF } = await import('jspdf');
    const property = mockProperties.find(p => p.id === job.property_id);
    const agent = mockUsers.find(u => u.id === job.agent_id);
    
    const pdf = new jsPDF();
    const invoiceNumber = `INV-${Date.now()}`;
    const issueDate = new Date();
    const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    
    pdf.setFontSize(24);
    pdf.text('INVOICE', 105, 30, { align: 'center' });
    pdf.setFontSize(16);
    pdf.text(`#${invoiceNumber}`, 105, 40, { align: 'center' });
    
    pdf.setFontSize(12);
    pdf.text('Bill To:', 20, 60);
    pdf.text(agent?.name || '', 20, 70);
    pdf.text(agent?.company || '', 20, 80);
    pdf.text(agent?.email || '', 20, 90);
    
    pdf.text('Property:', 120, 60);
    pdf.text(property?.address || '', 120, 70);
    pdf.text(`${property?.city}, ${property?.state} ${property?.zip}`, 120, 80);
    
    pdf.text(`Issue Date: ${issueDate.toLocaleDateString()}`, 20, 110);
    pdf.text(`Due Date: ${dueDate.toLocaleDateString()}`, 20, 120);
    pdf.text(`Job: ${job.title}`, 20, 130);
    
    pdf.text('Description', 20, 150);
    pdf.text('Amount', 160, 150);
    pdf.line(20, 155, 190, 155);
    
    pdf.text(job.title, 20, 165);
    pdf.text(`Rs.${job.budget_max}`, 160, 165);
    
    pdf.setFontSize(14);
    pdf.text(`TOTAL: Rs.${job.budget_max}`, 120, 200);
    
    pdf.save(`Invoice-${job.title.replace(/\s+/g, '-')}-${invoiceNumber}.pdf`);
    showToast('Invoice generated successfully!', 'success');
  };

  if (!currentUser) return null;

  const contractorJobs = mockJobs.filter(job => job.assigned_contractor_id === currentUser.id);
  const jobs = activeTab === 'all' ? contractorJobs : contractorJobs.filter(job => job.status === activeTab);

  const tabs = [
    { key: 'all' as const, label: 'All', count: contractorJobs.length, icon: CheckCircle },
    { key: 'assigned' as const, label: 'Assigned', count: contractorJobs.filter(j => j.status === 'assigned').length, icon: Clock },
    { key: 'in_progress' as const, label: 'In Progress', count: contractorJobs.filter(j => j.status === 'in_progress').length, icon: AlertCircle },
    { key: 'under_review' as const, label: 'Under Review', count: contractorJobs.filter(j => j.status === 'under_review').length, icon: Clock },
    { key: 'completed' as const, label: 'Completed', count: contractorJobs.filter(j => j.status === 'completed').length, icon: CheckCircle },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
          Active Jobs
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your assigned projects
        </p>
      </div>

      {/* Tabs */}
      <div className="card p-1">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors flex items-center space-x-2 ${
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

      {/* Job Status Cards */}
      {activeTab === 'all' && (
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {contractorJobs.filter(j => ['assigned', 'in_progress'].includes(j.status)).length}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Active Projects</p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {contractorJobs.filter(j => j.status === 'under_review').length}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Under Review</p>
          </div>
          
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {contractorJobs.filter(j => j.status === 'completed').length}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Completed</p>
          </div>
        </div>
      )}

      {/* Jobs List */}
      {jobs.length > 0 ? (
        <div className="grid lg:grid-cols-2 gap-6">
          {jobs.map(job => (
            <div key={job.id} className="card p-6">
              <JobCard job={job} showProperty={true} showContractor={false} showActions={false} className="!p-0 !shadow-none !border-0" />
              {/* Action Buttons */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {job.status === 'assigned' && (
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => showToast('Start job feature coming soon', 'info')}
                      className="btn-primary text-sm flex-1"
                    >
                      Start Job
                    </button>
                    <button 
                      onClick={() => showToast('Message feature coming soon', 'info')}
                      className="btn-outline text-sm"
                    >
                      Message Agent
                    </button>
                  </div>
                )}
                
                {job.status === 'in_progress' && (
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => showToast('Update progress feature coming soon', 'info')}
                      className="btn-primary text-sm flex-1"
                    >
                      Update Progress
                    </button>
                    <button 
                      onClick={() => showToast('Mark complete feature coming soon', 'info')}
                      className="btn-secondary text-sm"
                    >
                      Mark Complete
                    </button>
                  </div>
                )}
                
                {job.status === 'under_review' && (
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {
                        setSelectedJob(job);
                        setShowModal(true);
                      }}
                      className="btn-outline text-sm flex-1"
                    >
                      View Feedback
                    </button>
                    <button 
                      onClick={() => handleGenerateInvoice(job)}
                      className="btn-primary text-sm flex-1"
                    >
                      Generate Invoice
                    </button>
                  </div>
                )}
                
                {job.status === 'completed' && (
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleGenerateInvoice(job)}
                      className="btn-primary text-sm w-full"
                    >
                      Generate Invoice
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No jobs found"
          description={activeTab === 'all' ? "You don't have any assigned jobs yet" : `No jobs with status: ${activeTab}`}
          action={
            <Link href="/contractor/jobs/browse" className="btn-primary">
              Browse Available Jobs
            </Link>
          }
        />
      )}

      {/* Job Details/Feedback Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedJob.status === 'under_review' ? 'Agent Feedback' : 'Job Details'}
                </h2>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{selectedJob.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{selectedJob.description}</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{mockProperties.find(p => p.id === selectedJob.property_id)?.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>Due: {selectedJob.preferred_start_date ? new Date(selectedJob.preferred_start_date).toLocaleDateString() : 'Not specified'}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <IndianRupee className="w-4 h-4" />
                    <span>Budget: ₹{selectedJob.budget_min} - ₹{selectedJob.budget_max}</span>
                  </div>
                </div>
                
                {selectedJob.status === 'under_review' && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Agent Feedback</h4>
                    <p className="text-blue-800 dark:text-blue-200 text-sm">
                      "Great work on this project! The quality of work meets our standards. 
                      Please submit the final invoice for processing. The completion photos 
                      look excellent and the client is satisfied with the results."
                    </p>
                    <div className="mt-2 text-xs text-blue-600 dark:text-blue-300">
                      - {mockUsers.find(u => u.id === selectedJob.agent_id)?.name} • 2 hours ago
                    </div>
                  </div>
                )}
                
                {selectedJob.status === 'completed' && (
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Job Completed</h4>
                    <p className="text-green-800 dark:text-green-200 text-sm">
                      This job has been successfully completed and approved. 
                      Completion date: {selectedJob.completed_date || new Date().toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="flex justify-end space-x-3 mt-6">
                <button 
                  onClick={() => setShowModal(false)}
                  className="btn-outline"
                >
                  Close
                </button>
                {(selectedJob.status === 'under_review' || selectedJob.status === 'completed') && (
                  <button 
                    onClick={() => {
                      handleGenerateInvoice(selectedJob);
                      setShowModal(false);
                    }}
                    className="btn-primary"
                  >
                    Generate Invoice
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}