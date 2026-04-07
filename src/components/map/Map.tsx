'use client'
import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('./DynamicMap'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-muted flex items-center justify-center animate-pulse">Loading Map...</div>
});

export default DynamicMap;
