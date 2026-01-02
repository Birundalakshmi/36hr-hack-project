'use client';

import { useState } from 'react';
import { Search, Star, MapPin, Phone, Mail, Briefcase } from 'lucide-react';

const mockContractors = [
  {
    id: '1',
    name: 'Mike Rodriguez',
    company: "Mike's Plumbing Services",
    specialties: ['Plumbing', 'Heating'],
    rating: 4.8,
    reviews: 127,
    location: 'Downtown',
    phone: '+1 (555) 123-4567',
    email: 'mike@mikesplumbing.com',
    avatar: '/avatars/mike.jpg',
  },
  {
    id: '2',
    name: 'Lisa Chen',
    company: 'Chen HVAC Solutions',
    specialties: ['HVAC', 'Electrical'],
    rating: 4.9,
    reviews: 89,
    location: 'Midtown',
    phone: '+1 (555) 234-5678',
    email: 'lisa@chenhvac.com',
    avatar: '/avatars/lisa.jpg',
  },
  {
    id: '3',
    name: 'David Wilson',
    company: 'Wilson Carpentry',
    specialties: ['Carpentry', 'General Repairs'],
    rating: 4.7,
    reviews: 156,
    location: 'Uptown',
    phone: '+1 (555) 345-6789',
    email: 'david@wilsoncarpentry.com',
    avatar: '/avatars/david.jpg',
  },
];

export default function FindContractors() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const specialties = ['All', 'Plumbing', 'HVAC', 'Electrical', 'Carpentry', 'General Repairs'];

  const filteredContractors = mockContractors.filter(contractor => {
    const matchesSearch = contractor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contractor.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === '' || selectedSpecialty === 'All' ||
                            contractor.specialties.includes(selectedSpecialty);
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white font-heading tracking-tight">
            Find Contractors
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Connect with trusted contractors for your property maintenance needs
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search contractors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            >
              {specialties.map(specialty => (
                <option key={specialty} value={specialty === 'All' ? '' : specialty}>
                  {specialty}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Contractors List */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-white/50 dark:border-slate-700/50 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredContractors.map(contractor => (
              <div key={contractor.id} className="bg-white dark:bg-slate-700 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-600">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-slate-200 dark:bg-slate-600 rounded-full flex items-center justify-center">
                      <span className="text-slate-600 dark:text-slate-300 font-semibold">
                        {contractor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        {contractor.name}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm">
                        {contractor.company}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-slate-900 dark:text-white font-semibold">
                      {contractor.rating}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 text-sm">
                      ({contractor.reviews})
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-4 h-4 text-slate-500" />
                    <div className="flex flex-wrap gap-2">
                      {contractor.specialties.map(specialty => (
                        <span
                          key={specialty}
                          className="px-2 py-1 bg-slate-100 dark:bg-slate-600 text-slate-700 dark:text-slate-300 text-xs rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-slate-500" />
                    <span className="text-slate-600 dark:text-slate-300 text-sm">
                      {contractor.location}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-600 dark:text-slate-300">
                        {contractor.phone}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-600 dark:text-slate-300">
                        {contractor.email}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-600">
                  <button className="w-full bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 text-white py-2 px-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
                    Contact Contractor
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredContractors.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                No contractors found
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                Try adjusting your search criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}