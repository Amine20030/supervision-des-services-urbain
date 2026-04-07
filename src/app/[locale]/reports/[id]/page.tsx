'use client'
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchReportById } from '@/services/api';
import { MapPin, Clock, ThumbsUp, MessageSquare, ChevronLeft, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useLocale } from 'next-intl';

export default function ReportDetailsPage() {
  const params = useParams();
  const locale = useLocale();
  const { id } = params;

  const { data: report, isLoading } = useQuery({
    queryKey: ['report', id],
    queryFn: () => fetchReportById(id as string)
  });

  if (isLoading) {
    return <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;
  }

  if (!report) {
    return <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center text-muted-foreground flex-col">
      <AlertCircle className="w-12 h-12 mb-4 text-muted-foreground/50" />
      <h2 className="text-xl font-bold">Report not found</h2>
      <Link href={`/${locale}`} className="mt-4 text-primary font-medium hover:underline">Return Home</Link>
    </div>;
  }

  return (
    <div className="bg-muted/10 min-h-[calc(100vh-3.5rem)] pb-20">
      <div className="bg-background/80 backdrop-blur-md border-b px-4 py-3 flex items-center justify-between sticky top-14 z-20">
        <Link href={`/${locale}`} className="p-1 -ml-1 text-muted-foreground hover:bg-muted rounded-full transition">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <span className="font-bold text-sm uppercase tracking-wider text-muted-foreground">{report.id}</span>
        <div className="w-6" />
      </div>

      {report.imageUrl && (
        <div className="w-full h-64 md:h-80 bg-muted relative">
          <img src={report.imageUrl} alt={report.title} className="object-cover w-full h-full" />
        </div>
      )}

      <div className="container max-w-2xl mx-auto px-4 py-6 -mt-6 relative z-10">
        <div className="bg-card rounded-2xl shadow-sm border p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold capitalize tracking-wide">
              {report.category}
            </span>
            <div className={`px-3 py-1 rounded-full text-xs font-bold border truncate max-w-[120px] text-center
              ${report.status === 'resolved' ? 'bg-green-100 text-green-800 border-green-200' : 
                report.status === 'in_progress' ? 'bg-blue-100 text-blue-800 border-blue-200' : 
                'bg-yellow-100 text-yellow-800 border-yellow-200'}
            `}>
              {report.status === 'resolved' ? 'Resolved' : 
               report.status === 'in_progress' ? 'In Progress' : 'Pending'}
            </div>
          </div>

          <h1 className="text-2xl font-bold mb-2 leading-tight">{report.title}</h1>
          <p className="text-muted-foreground text-sm mb-6 whitespace-pre-line leading-relaxed">{report.description}</p>

          <div className="grid grid-cols-2 gap-4 border-t pt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="truncate">{report.location.address || report.location.city}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{new Date(report.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-6">
            <button className="flex items-center justify-center gap-2 flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground py-2.5 rounded-xl transition font-semibold">
              <ThumbsUp className="w-4 h-4" />
              Upvote ({report.votes})
            </button>
            <button className="flex items-center justify-center gap-2 flex-1 bg-secondary hover:bg-secondary/80 text-secondary-foreground py-2.5 rounded-xl transition font-semibold">
              <MessageSquare className="w-4 h-4" />
              Comment
            </button>
          </div>
        </div>

        {/* Timeline */}
        <h3 className="text-lg font-bold mb-4 px-2 tracking-tight">Status Timeline</h3>
        <div className="bg-card rounded-2xl shadow-sm border p-6 mb-8">
          <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border/50 before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 -left-3 absolute">
                <CheckCircle2 className="w-3 h-3" />
              </div>
              <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)]">
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-foreground">Report Submitted</span>
                  <span className="text-xs text-muted-foreground">{new Date(report.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {['in_progress', 'resolved'].includes(report.status) && (
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-background bg-blue-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 -left-3 absolute">
                  <CheckCircle2 className="w-3 h-3" />
                </div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)]">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">In Progress</span>
                    <span className="text-xs text-muted-foreground">{new Date(report.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            )}

            {report.status === 'resolved' && (
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-background bg-green-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 -left-3 absolute">
                  <CheckCircle2 className="w-3 h-3" />
                </div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)]">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">Resolved</span>
                    <span className="text-xs text-muted-foreground">Resolution confirmed by authorities</span>
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
