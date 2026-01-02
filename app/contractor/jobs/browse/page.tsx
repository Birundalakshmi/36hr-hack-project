'use client';

import { useState } from 'react';
import { Search, Filter, MapPin, IndianRupee } from 'lucide-react';
import { mockJobs } from '@/lib/mockData';
import { ISSUE_TYPES, PRIORITY_LEVELS } from '@/lib/constants';
import JobCard from '@/components/shared/JobCard';
import EmptyState from '@/components/shared/EmptyState';

export default function BrowseJobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState([0, 2000]);
  const [sortBy, setSortBy] = useState('Most Recent');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const availableJobs = mockJobs.filter(job => job.status === 'open');
  
  const filteredJobs = availableJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.issue_type);
    const matchesPriority = selectedPriorities.length === 0 || selectedPriorities.includes(job.priority);
    const matchesBudget = job.budget_max >= budgetRange[0] && job.budget_min <= budgetRange[1];
    
    return matchesSearch && matchesType && matchesPriority && matchesBudget;
  });

  const toggleFilter = (value: string, selected: string[], setter: (values: string[]) => void) => {
    if (selected.includes(value)) {
      setter(selected.filter(item => item !== value));
    } else {
      setter([...selected, value]);
    }
  };

  return (
    <div className="flex gap-6">
      {/* Filters Sidebar */}
      <div className="w-80 space-y-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </h2>

          {/* Search */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search Jobs
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title or description..."
                className="input-field pl-10"
              />
            </div>
          </div>

          {/* Issue Types */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Issue Type
            </label>
            <div className="space-y-2">
              {ISSUE_TYPES.map(type => (
                <label key={type.value} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type.value)}
                    onChange={() => toggleFilter(type.value, selectedTypes, setSelectedTypes)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex items-center">
                    <span className="mr-2">{type.icon}</span>
                    {type.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Priority
            </label>
            <div className="space-y-2">
              {PRIORITY_LEVELS.map(priority => (
                <label key={priority.value} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedPriorities.includes(priority.value)}
                    onChange={() => toggleFilter(priority.value, selectedPriorities, setSelectedPriorities)}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    {priority.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Budget Range */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Budget Range
            </label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={budgetRange[0]}
                  onChange={(e) => setBudgetRange([parseInt(e.target.value) || 0, budgetRange[1]])}
                  className="input-field text-sm"
                  placeholder="Min"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  value={budgetRange[1]}
                  onChange={(e) => setBudgetRange([budgetRange[0], parseInt(e.target.value) || 2000])}
                  className="input-field text-sm"
                  placeholder="Max"
                />
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedTypes([]);
              setSelectedPriorities([]);
              setBudgetRange([0, 2000]);
            }}
            className="w-full btn-outline text-sm"
          >
            Clear All Filters
          </button>
        </div>
      </div>

      {/* Jobs List */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
              Browse Jobs
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Showing {filteredJobs.length} available jobs
            </p>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center justify-between w-48 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 text-sm font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <span>{sortBy}</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showSortDropdown && (
              <div className="absolute top-full mt-1 w-48 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg z-10">
                {['Most Recent', 'Oldest First', 'Highest Budget', 'Lowest Budget', 'Closest Distance', 'Most Urgent', 'Least Urgent', 'Alphabetical'].map(option => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortBy(option);
                      setShowSortDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="space-y-6">
            {filteredJobs.map(job => (
              <JobCard 
                key={job.id} 
                job={{...job, images: []}} 
                showContractor={false}
                showActions={true}
                userRole="contractor"
                className="hover:shadow-md transition-shadow"
                fromPage="browse"
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search className="w-16 h-16" />}
            title="No jobs match your filters"
            description="Try adjusting your search criteria to find more opportunities"
            action={
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTypes([]);
                  setSelectedPriorities([]);
                  setBudgetRange([0, 2000]);
                }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            }
          />
        )}
      </div>
    </div>
  );
}