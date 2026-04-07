'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Map, PlusCircle, User } from 'lucide-react';
import { useLocale } from 'next-intl';

export default function BottomNav() {
  const pathname = usePathname();
  const locale = useLocale();
  
  const navItems = [
    { name: 'Home', href: `/${locale}`, icon: Home },
    { name: 'Map', href: `/${locale}/map`, icon: Map },
    { name: 'Report', href: `/${locale}/report`, icon: PlusCircle, highlight: true },
    { name: 'Profile', href: `/${locale}/dashboard`, icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 z-50 w-full bg-background border-t pb-safe shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname === item.href.replace(`/${locale}`, '');
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 
                ${isActive ? 'text-primary' : 'text-muted-foreground'}
                ${item.highlight ? '-mt-6' : ''}`}
            >
              <div className={`
                flex items-center justify-center transition-all duration-200
                ${item.highlight ? 'bg-primary text-primary-foreground rounded-full w-14 h-14 shadow-lg border-4 border-background active:scale-95' : 'active:scale-95'}
              `}>
                <item.icon className={item.highlight ? 'w-6 h-6' : 'w-5 h-5'} />
              </div>
              {!item.highlight && <span className="text-[10px] font-medium">{item.name}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
