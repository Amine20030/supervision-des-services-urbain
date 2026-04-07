'use client'
import { useQuery } from '@tanstack/react-query';
import { fetchReports } from '@/services/api';
import Map from '@/components/map/Map';
import { useTranslations } from 'next-intl';

export default function MapPage() {
  const { data: reports, isLoading } = useQuery({
    queryKey: ['reports', 'all'],
    queryFn: fetchReports
  });
  
  return (
    <main className="flex flex-col h-[calc(100vh-3.5rem)] md:h-[calc(100vh-3.5rem)] overflow-hidden">
      <div className="bg-background border-b px-4 py-3 flex items-center justify-between z-10 w-full shadow-sm">
        <h1 className="font-bold text-lg">Interactive Map</h1>
        <div className="flex gap-2">
          <select className="text-sm border rounded p-1.5 bg-background font-medium focus:ring-[1.5px] focus:ring-primary outline-none">
            <option>All Issues</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>
        </div>
      </div>
      <div className="flex-1 w-full relative">
        <Map reports={reports || []} interactive={true} />
        
        {isLoading && (
          <div className="absolute inset-0 bg-background/50 z-10 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg font-medium text-sm text-primary flex items-center gap-3">
              <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
              Loading map data...
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
