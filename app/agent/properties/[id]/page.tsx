'use client';

import { useParams } from 'next/navigation';
import { getPropertyById } from '@/lib/mockData';

export default function PropertyDetailsPage() {
  const params = useParams();
  const propertyId = params.id as string;
  const property = getPropertyById(propertyId);
  
  if (!property) {
    return <div>Property not found</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Property Details</h1>
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">{property.address}</h2>
        <p className="text-gray-600 dark:text-gray-400">{property.city}, {property.state} {property.zip}</p>
        <p className="mt-2">Type: {property.type}</p>
        <p>Active Jobs: {property.active_jobs}</p>
        <p>Completed Jobs: {property.completed_jobs}</p>
      </div>
    </div>
  );
}