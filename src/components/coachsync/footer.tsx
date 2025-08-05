import Link from 'next/link';
import { Dumbbell, Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-card border-t text-card-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About Us */}
          <div className="space-y-4">
            <Link href="#home" className="flex items-center gap-2">
              <Dumbbell className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline">CoachSync</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Forge your strongest self with personalized fitness coaching that syncs with your life and goals.
            </p>
          </div>

          {/* Column 2: Contact Info & Legal */}
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">Contact Info</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Woodberry Down, London N4 2TG</li>
              <li><a href="tel:1234567890" className="hover:text-primary">1234 567 890</a></li>
              <li><a href="mailto:test@test.com" className="hover:text-primary">test@test.com</a></li>
            </ul>
            <h4 className="font-headline text-lg font-semibold mt-6">Legal</h4>
            <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary">About</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="#pro-tips" className="text-muted-foreground hover:text-primary">AI Pro Tips</Link></li>
              <li><Link href="#testimonials" className="text-muted-foreground hover:text-primary">Testimonials</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          {/* Column 4: Stay Updated */}
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">Stay Updated</h4>
            <p className="text-sm text-muted-foreground">Subscribe to our newsletter for the latest fitness tips and offers.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {year} CoachSync. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
