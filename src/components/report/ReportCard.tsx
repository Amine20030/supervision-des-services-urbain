import { Report } from '@/types';
import { MapPin, Clock, ThumbsUp } from 'lucide-react';

export default function ReportCard({ report }: { report: Report }) {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    in_progress: 'bg-blue-100 text-blue-800 border-blue-200',
    resolved: 'bg-green-100 text-green-800 border-green-200',
  };

  const statusLabels = {
    pending: 'Pending',
    in_progress: 'In Progress',
    resolved: 'Resolved',
  };

  return (
    <div className="bg-card rounded-xl border shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      {report.imageUrl && (
        <div className="w-full h-40 bg-muted relative">
          {/* Using img for MVP rather than next/image to skip hostname config */}
          <img src={report.imageUrl} alt={report.title} className="object-cover w-full h-full" />
          <div className="absolute top-2 right-2">
            <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${statusColors[report.status]}`}>
              {statusLabels[report.status]}
            </span>
          </div>
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-bold text-lg mb-1 leading-tight line-clamp-2">{report.title}</h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mb-3 flex-1">{report.description}</p>
        
        <div className="flex items-center text-xs text-muted-foreground space-x-3 mb-3 border-t pt-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate max-w-[120px]" dir="auto">{report.location.address || report.location.city}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(report.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center bg-muted px-2 py-1 rounded text-xs font-medium text-foreground capitalize">
            {report.category}
          </span>
          <div className="flex items-center text-xs font-semibold text-primary">
            <ThumbsUp className="w-3.5 h-3.5 mr-1" />
            {report.votes}
          </div>
        </div>
      </div>
    </div>
  );
}
