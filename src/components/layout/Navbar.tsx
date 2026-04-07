'use client'
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, MapPin, Globe } from 'lucide-react';

export default function Navbar() {
  const t = useTranslations('Index');
  const locale = useLocale();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 md:px-8">
        <div className="mr-4 flex">
          <Link href={`/${locale}`} className="flex items-center space-x-2 gap-2">
            <div className="bg-primary p-1.5 rounded-md">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold sm:inline-block text-lg">
              FixMyStreet MA
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
          </div>
          <nav className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-4 text-sm font-medium">
              <Link href={`/${locale}`} className="hover:text-primary transition">Home</Link>
              <Link href={`/${locale}/map`} className="hover:text-primary transition">Map</Link>
              <Link href={`/${locale}/report`} className="text-primary font-bold">Report Issue</Link>
            </div>
            
            <button className="flex items-center gap-1 justify-center p-2 rounded-md hover:bg-muted text-sm font-medium mr-2">
              <Globe className="w-4 h-4" />
              <span>{locale.toUpperCase().split('-')[0]}</span>
            </button>
            <button className="md:hidden">
              <Menu className="h-6 w-6" />
            </button>
          </nav>
        </div>
      </div>
    </nav>
  );
}
