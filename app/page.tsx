
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import HeroSection from './HeroSection';
import AboutPreview from './AboutPreview';
import ServicesPreview from './ServicesPreview';
import ProcessSection from './services/ProcessSection';
import TrustSection from './TrustSection';
import GalleryPreview from './GalleryPreview';
import TestimonialsSection from './TestimonialsSection';
import CTASection from './CTASection';
import { getSettings } from '@/lib/db/settings';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const settings = await getSettings();
  const heroSlides = [
    { url: settings.hero_image_1_url, alt: settings.hero_image_1_alt },
    { url: settings.hero_image_2_url, alt: settings.hero_image_2_alt },
    { url: settings.hero_image_3_url, alt: settings.hero_image_3_alt },
    { url: settings.hero_image_4_url, alt: settings.hero_image_4_alt },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection slides={heroSlides} />
        <AboutPreview />
        <ServicesPreview />
        <ProcessSection />
        <TrustSection />
        <GalleryPreview />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
