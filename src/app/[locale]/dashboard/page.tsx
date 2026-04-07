'use client'
import { useQuery } from '@tanstack/react-query';
import { fetchReports } from '@/services/api';
import ReportCard from '@/components/report/ReportCard';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { User, Award, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const locale = useLocale();
  const { data: reports, isLoading } = useQuery({
    queryKey: ['reports', 'my_reports'],
    queryFn: fetchReports
  }); // Using fetchReports as mock for 'my reports'

  return (
    <div className="bg-muted/10 min-h-[calc(100vh-3.5rem)] pb-20">
      <div className="bg-primary px-4 py-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 blur-xl translate-x-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-white"></div>
        <div className="container max-w-3xl mx-auto flex items-center gap-4 relative z-10 text-primary-foreground">
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Amine B.</h1>
            <p className="text-primary-foreground/80 text-sm font-medium">Citizen from Casablanca</p>
          </div>
        </div>
      </div>

      <div className="container max-w-3xl mx-auto px-4 py-6 -mt-8 relative z-20">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-card rounded-2xl shadow-sm border p-4 flex flex-col items-center justify-center text-center">
            <div className="bg-blue-100 text-blue-600 w-10 h-10 rounded-full flex items-center justify-center mb-2">
              <Award className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold">{reports?.length || 0}</div>
            <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider mt-1">Reports Made</div>
          </div>
          <div className="bg-card rounded-2xl shadow-sm border p-4 flex flex-col items-center justify-center text-center">
            <div className="bg-green-100 text-green-600 w-10 h-10 rounded-full flex items-center justify-center mb-2">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold">1</div>
            <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider mt-1">Issues Resolved</div>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-4 tracking-tight">My Reports</h2>
        
        {isLoading ? (
          <div className="space-y-4 animate-pulse">
             {[1, 2].map(i => <div key={i} className="h-40 bg-muted rounded-2xl w-full" />)}
          </div>
        ) : (
          <div className="space-y-6">
            {reports?.slice(0, 3).map(report => (
              <Link href={`/${locale}/reports/${report.id}`} key={report.id} className="block transition-transform active:scale-[0.98]">
                <ReportCard report={report} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
