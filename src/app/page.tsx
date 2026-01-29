import Link from 'next/link';
import Hero from '@/components/Hero';
import TrustBadges from '@/components/TrustBadges';
import HowItWorks from '@/components/HowItWorks';
import Transformations from '@/components/Transformations';
import DoctorEndorsements from '@/components/DoctorEndorsements';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Trust Badges */}
      <TrustBadges />

      {/* How It Works */}
      <HowItWorks />

      {/* Services */}
      <Services />

      {/* Transformations */}
      <Transformations />

      {/* Doctor Endorsements */}
      <DoctorEndorsements />

      {/* Stats */}
      <Stats />

      {/* Call to Action */}
      <CTA />
    </div>
  );
}
