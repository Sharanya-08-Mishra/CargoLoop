import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './landing/Navbar';
import Hero from './landing/Hero';
import RoutesTable from './landing/RoutesTable';
import CapacityGrid from './landing/CapacityGrid';
import CraneScene from './landing/CraneScene';
import Tracking from './landing/Tracking';
import BookingCTA from './landing/BookingCTA';
import Footer from './landing/Footer';

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  onEnterApp: (
    role: 'customer' | 'company' | 'transporter' | 'admin' | 'business',
    initialTab?: string,
    packageCode?: string
  ) => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  // Smooth scrolling via Lenis synced to GSAP ScrollTrigger (respecting prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleBookCapacity = () => onEnterApp('company', 'company');
  const handleTrackPackage = (code: string) => onEnterApp('customer', 'customer', code);
  const handleOpenRole = (role: 'customer' | 'company' | 'transporter') => onEnterApp(role);

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0B1B3F] selection:bg-[#FF4A1C]/20">
      <Navbar
        onBookCapacity={handleBookCapacity}
        onTrackPackage={handleTrackPackage}
        onOpenRole={handleOpenRole}
      />

      <main>
        <Hero />
        <RoutesTable onSelectRoute={handleBookCapacity} />
        <CapacityGrid onBookSlot={handleBookCapacity} />
        <CraneScene />
        <Tracking onTrackPackage={handleTrackPackage} />
        <BookingCTA
          onBookCapacity={handleBookCapacity}
          onTrackPackage={handleTrackPackage}
        />
      </main>

      <Footer onOpenRole={handleOpenRole} />
    </div>
  );
}
