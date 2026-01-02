'use client';

import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getPropertiesByAgentId } from '@/lib/mockData';
import PropertyCard from '@/components/shared/PropertyCard';
import EmptyState from '@/components/shared/EmptyState';

export default function PropertiesPage() {
  const { currentUser } = useAuth();
  
  if (!currentUser) return null;

  const properties = getPropertiesByAgentId(currentUser.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-heading">
            Properties
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your property portfolio
          </p>
        </div>
        <Link href="/agent/properties/new" className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Property</span>
        </Link>
      </div>

      {properties.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No properties yet"
          description="Add your first property to start managing maintenance requests"
          action={
            <Link href="/agent/properties/new" className="btn-primary">
              Add Property
            </Link>
          }
        />
      )}
    </div>
  );
}