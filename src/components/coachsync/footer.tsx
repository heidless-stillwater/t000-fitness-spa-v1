import Link from "next/link";
import { Dumbbell } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full py-6 bg-card border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <Link href="#home" className="flex items-center gap-2">
          <Dumbbell className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold font-headline text-foreground">CoachSync</span>
        </Link>
        <p className="text-sm text-muted-foreground">
          © {year} CoachSync. All rights reserved.
        </p>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="#about" className="text-sm text-muted-foreground hover:text-primary underline-offset-4 transition-colors">
            About
          </Link>
          <Link href="#services" className="text-sm text-muted-foreground hover:text-primary underline-offset-4 transition-colors">
            Services
          </Link>
          <Link href="#contact" className="text-sm text-muted-foreground hover:text-primary underline-offset-4 transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
