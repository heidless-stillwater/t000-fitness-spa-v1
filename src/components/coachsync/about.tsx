import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">About Me</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Your Partner in Fitness</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I'm not just a coach; I'm your dedicated partner on the journey to a healthier, stronger you. My philosophy is rooted in science-backed training methods, personalized nutrition, and building sustainable habits that last a lifetime. I believe fitness is more than just exercise; it's about empowering you to live your best life.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              With over a decade of experience in the fitness industry, I've helped hundreds of clients break through plateaus, discover their strength, and transform their bodies and minds. Let's work together to unlock your full potential.
            </p>
          </div>
          <Image
            src="https://storage.googleapis.com/heidless_case_studies/c-fitness-coach/live-about-trainer-headshot.jpg"
            alt="Fitness Coach"
            width={400}
            height={400}
            data-ai-hint="fitness coach"
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
