'use client'
import { useTranslations, useLocale } from 'next-intl';
import { useQuery } from '@tanstack/react-query';
import { fetchReports } from '@/services/api';
import ReportCard from '@/components/report/ReportCard';
import { AlertTriangle, Lightbulb, Recycle, Droplets } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const t = useTranslations('Index');
  const tCat = useTranslations('Categories');
  const locale = useLocale();

  const { data: reports, isLoading } = useQuery({
    queryKey: ['reports', 'latest'],
    queryFn: fetchReports
  });

  const categories = [
    { id: 'road', name: tCat('road'), icon: AlertTriangle, color: 'text-orange-500 bg-orange-100' },
    { id: 'light', name: tCat('light'), icon: Lightbulb, color: 'text-yellow-500 bg-yellow-100' },
    { id: 'waste', name: tCat('waste'), icon: Recycle, color: 'text-green-500 bg-green-100' },
    { id: 'water', name: tCat('water'), icon: Droplets, color: 'text-blue-500 bg-blue-100' },
  ];

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary px-4 py-12 md:py-20 text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10 blur-xl translate-x-1/3 -translate-y-1/3 w-96 h-96 rounded-full bg-white"></div>
        <div className="container relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            {t('title')}
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl">
            A cleaner and safer city starts with you! Report issues instantly to local authorities.
          </p>
          <Link 
            href={`/${locale}/report`}
            className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
          >
            {t('cta')}
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-8 -mt-8 relative z-20">
        <div className="bg-card rounded-2xl shadow-md p-4 flex justify-between gap-4 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-2 min-w-[70px]">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${cat.color}`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-semibold text-foreground/80 whitespace-nowrap">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Reports */}
      <section className="container mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6 border-b pb-2">
          <h2 className="text-2xl font-bold">Recent Reports</h2>
          <Link href={`/${locale}/map`} className="text-primary font-semibold text-sm hover:underline">
            View on Map &rarr;
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-muted rounded-xl h-80 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports?.map(report => (
              <Link href={`/${locale}/reports/${report.id}`} key={report.id}>
                <ReportCard report={report} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
