"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Dumbbell, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { ThemeSwitcher } from '../theme-switcher';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#pro-tips', label: 'AI Pro Tips' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-shadow duration-300",
      hasScrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center gap-2">
          <Dumbbell className="h-[25px] w-[25px] text-primary" />
          <span className="text-[23px] font-bold font-headline text-foreground">CoachSync</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-[18px] font-medium text-muted-foreground transition-colors hover:text-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:1234567890" className="flex items-center gap-2 text-[18px] font-medium text-muted-foreground transition-colors hover:text-primary">
            <Phone className="h-4 w-4" />
            1234 567 890
          </a>
          <Button asChild className="text-[18px]">
            <Link href="#contact">Start Here</Link>
          </Button>
          <ThemeSwitcher />
        </div>
        <div className="md:hidden flex items-center gap-2">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
                 <a href="tel:1234567890" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                  <Phone className="h-5 w-5" />
                  1234 567 890
                </a>
                <Button asChild className="mt-4 text-[18px]" onClick={closeMenu}>
                  <Link href="#contact">Start Here</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
