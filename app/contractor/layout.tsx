'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/shared/Sidebar';
import Header from '@/components/shared/Header';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function ContractorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentUser, isLoading, isTransitioning } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!currentUser || currentUser.role !== 'contractor')) {
      router.push('/login');
    }
  }, [currentUser, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!currentUser || currentUser.role !== 'contractor') {
    return null;
  }

  return (
    <div className={`h-screen bg-gray-50 dark:bg-gray-900 flex transition-all duration-500 ease-out ${
      isTransitioning 
        ? 'animate-slide-in-right opacity-0 scale-95 blur-sm' 
        : 'animate-slide-in-complete opacity-100 scale-100 blur-0'
    }`}>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}