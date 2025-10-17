import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import RagPipeline from '@/components/RagPipeline';
import PersonaShowcase from '@/components/PersonaShowcase';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,153,51,0.15),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(19,136,8,0.08),_transparent_60%)]" />
      </div>

      <Navbar />
      <Hero />
      <Features />
      <RagPipeline />
      <PersonaShowcase />
      <CallToAction />
      <Footer />
    </main>
  );
}
