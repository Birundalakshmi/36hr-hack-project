import Link from 'next/link';
import { MapPin, Home, Briefcase, Eye, Plus } from 'lucide-react';
import { Property } from '@/lib/types';
import { cn } from '@/lib/utils';
import StatusBadge from '@/components/shared/StatusBadge';

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export default function PropertyCard({ property, className }: PropertyCardProps) {
  const propertyTypeIcons = {
    apartment: '🏢',
    house: '🏠',
    commercial: '🏢',
  };

  return (
    <div className={cn('card-hover group', className)}>
      {/* Property Image */}
      <div className="relative h-48 rounded-t-xl overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.address}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-4 left-4">
          <StatusBadge 
            status={property.active_jobs > 0 ? 'in_progress' : 'completed'}
            className="bg-white/90 backdrop-blur-sm"
          />
        </div>
        <div className="absolute top-4 right-4">
          <span className="text-2xl">{propertyTypeIcons[property.type]}</span>
        </div>
      </div>

      {/* Property Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-gray-900 dark:text-white text-lg leading-tight">
            {property.address}
          </h3>
        </div>

        <div className="flex items-center text-gray-600 dark:text-gray-400 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.city}, {property.state} {property.zip}</span>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <Home className="w-4 h-4 mr-2" />
            <span className="capitalize">{property.type}</span>
          </div>
          {property.size_sqft && (
            <div className="text-gray-600 dark:text-gray-400">
              {property.size_sqft.toLocaleString()} sq ft
            </div>
          )}
          {property.bedrooms && (
            <div className="text-gray-600 dark:text-gray-400">
              {property.bedrooms} bed
            </div>
          )}
          {property.bathrooms && (
            <div className="text-gray-600 dark:text-gray-400">
              {property.bathrooms} bath
            </div>
          )}
        </div>

        {/* Job Stats */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center text-yellow-600 dark:text-yellow-400">
              <Briefcase className="w-4 h-4 mr-1" />
              <span>{property.active_jobs} active</span>
            </div>
            <div className="flex items-center text-green-600 dark:text-green-400">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
              <span>{property.completed_jobs} completed</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Link
            href={`/agent/properties/${property.id}`}
            className="flex-1 btn-outline py-2 text-sm flex items-center justify-center"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Link>
          <Link
            href={`/agent/jobs/post?property=${property.id}`}
            className="flex-1 btn-primary py-2 text-sm flex items-center justify-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Post Job
          </Link>
        </div>
      </div>
    </div>
  );
}