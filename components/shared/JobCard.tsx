import Link from 'next/link';
import { Calendar, MapPin, IndianRupee, Clock, User, Eye, CheckCircle, Play, UserCheck } from 'lucide-react';
import { Job, Property, User as UserType } from '@/lib/types';
import { formatCurrency, formatRelativeTime, getIssueTypeIcon } from '@/lib/utils';
import { getPropertyById, getUserById } from '@/lib/mockData';
import StatusBadge from '@/components/shared/StatusBadge';

// Helper function to get status color and progress
const getJobStatusInfo = (status: string) => {
  switch (status) {
    case 'open':
      return { color: 'blue', progress: 0, icon: Eye, borderColor: 'border-l-blue-500' };
    case 'assigned':
      return { color: 'yellow', progress: 25, icon: UserCheck, borderColor: 'border-l-yellow-500' };
    case 'in_progress':
      return { color: 'orange', progress: 60, icon: Play, borderColor: 'border-l-orange-500' };
    case 'completed':
      return { color: 'green', progress: 100, icon: CheckCircle, borderColor: 'border-l-green-500' };
    default:
      return { color: 'gray', progress: 0, icon: Eye, borderColor: 'border-l-gray-500' };
  }
};

// Enhanced Status Badge Component
const EnhancedStatusBadge = ({ status }: { status: string }) => {
  const statusInfo = getJobStatusInfo(status);
  const Icon = statusInfo.icon;
  
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    yellow: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    orange: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    green: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    gray: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
  };
  
  return (
    <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold ${colorClasses[statusInfo.color as keyof typeof colorClasses]}`}>
      <Icon className="w-3 h-3 mr-1.5" />
      {status.replace('_', ' ').toUpperCase()}
    </div>
  );
};

interface JobCardProps {
  job: Job;
  showProperty?: boolean;
  showContractor?: boolean;
  showActions?: boolean;
  userRole?: 'agent' | 'contractor';
  className?: string;
  fromPage?: string;
}

export default function JobCard({ 
  job, 
  showProperty = true, 
  showContractor = true,
  showActions = true,
  userRole = 'agent',
  className = '',
  fromPage = ''
}: JobCardProps) {
  const property = getPropertyById(job.property_id);
  const contractor = job.assigned_contractor_id ? getUserById(job.assigned_contractor_id) : null;
  const statusInfo = getJobStatusInfo(job.status);

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900/50 overflow-hidden ${statusInfo.borderColor} border-l-4 ${className}`}>
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 p-6 border-b border-slate-200 dark:border-slate-600">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-black text-slate-900 dark:text-white text-xl leading-tight tracking-tight mb-3">
              {job.title}
            </h3>
            <div className="flex items-center gap-3 mb-2">
              <EnhancedStatusBadge status={job.status} />
              <StatusBadge priority={job.priority} />
            </div>
            {showProperty && property && (
              <div className="flex items-center text-slate-500 dark:text-slate-400">
                <MapPin className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">{property.address}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        {/* Description */}
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-5 line-clamp-2 leading-relaxed">
          {job.description}
        </p>

        {/* Images */}
        {job.images && job.images.length > 0 && (
          <div className="mb-5">
            <div className="grid grid-cols-3 gap-2">
              {job.images.slice(0, 3).map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Job image ${index + 1}`}
                  className="w-full h-20 object-cover rounded-lg"
                />
              ))}
            </div>
            {job.images.length > 3 && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                +{job.images.length - 3} more images
              </p>
            )}
          </div>
        )}

        {/* Progress Section */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Progress</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {statusInfo.progress}%
            </span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${
                statusInfo.color === 'blue' ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                statusInfo.color === 'yellow' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                statusInfo.color === 'orange' ? 'bg-gradient-to-r from-orange-400 to-orange-600' :
                statusInfo.color === 'green' ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gray-500'
              }`}
              style={{ width: `${statusInfo.progress}%` }}
            />
          </div>
        </div>

        {/* Job Details Grid */}
        <div className="grid grid-cols-1 gap-3 mb-5">
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-center">
              <IndianRupee className="w-4 h-4 mr-2 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Budget</span>
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {formatCurrency(job.budget_min)} - {formatCurrency(job.budget_max)}
            </span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Posted</span>
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {formatRelativeTime(job.posted_date)}
            </span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2 text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Contractor</span>
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              {contractor?.name || 'Unassigned'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions Footer */}
      {showActions && (
        <div className="p-6 pt-0">
          <div className="flex justify-center">
            <Link
              href={userRole === 'contractor' ? `/contractor/jobs/${job.id}${fromPage ? `?from=${fromPage}` : ''}` : `/agent/jobs/${job.id}`}
              className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center justify-center"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}