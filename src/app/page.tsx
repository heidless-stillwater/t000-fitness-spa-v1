import Header from '@/components/coachsync/header';
import Hero from '@/components/coachsync/hero';
import About from '@/components/coachsync/about';
import Services from '@/components/coachsync/services';
import Cta from '@/components/coachsync/cta';
import AiProTips from '@/components/coachsync/ai-pro-tips';
import Testimonials from '@/components/coachsync/testimonials';
import Contact from '@/components/coachsync/contact';
import Footer from '@/components/coachsync/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Cta />
        <AiProTips />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
