import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section id="home" className="relative h-[calc(100vh-80px)] w-full flex items-center justify-center text-white">
      <Image
        src="https://storage.googleapis.com/heidless_case_studies/c-life-coach/images-live/homepage-hero.jpg"
        alt="Person working out in a modern gym"
        fill
        style={{ objectFit: 'cover' }}
        className="z-0"
        data-ai-hint="gym workout"
        priority
      />
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <div className="relative z-20 container px-4 md:px-6 text-center space-y-6">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl">
          <span className="text-accent">Forge</span> Your Strongest <span className="text-accent">Self</span>
        </h1>
        <p className="max-w-[700px] mx-auto text-lg md:text-xl text-neutral-200">
          Personalized fitness coaching that syncs with your life and goals. Stop wishing, start doing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-[17px]">
            <Link href="#contact">Start Your Journey</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-[17px] border-white text-white bg-transparent hover:bg-white/10 hover:text-white">
            <Link href="#services">View Programs</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
