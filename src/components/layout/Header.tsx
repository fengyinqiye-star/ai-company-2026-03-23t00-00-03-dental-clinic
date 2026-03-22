'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { navItems } from '@/data/navigation';
import CTAButton from '@/components/ui/CTAButton';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 shadow-header backdrop-blur-md'
            : 'bg-white'
        }`}
      >
        <div className="container-custom flex items-center justify-between py-3 lg:py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-bold text-mint-600 lg:text-xl">
              なかむら歯科クリニック
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-mint-600'
                    : 'text-text-secondary hover:text-mint-500'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <CTAButton href="/reservation" size="sm" className="ml-2">
              WEB予約
            </CTAButton>
          </nav>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-md text-text-secondary lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="メニューを開く"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
