import { LanguageProvider } from '@/components/LanguageProvider';
import LanguageToggle from '@/components/LanguageToggle';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import MenuSection from '@/components/MenuSection';
import GallerySection from '@/components/GallerySection';
import HoursSection from '@/components/HoursSection';
import WhatsAppButton from '@/components/WhatsAppButton';
import FooterSection from '@/components/FooterSection';

export default function Page() {
  return (
    <LanguageProvider>
      <LanguageToggle />
      <WhatsAppButton />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <HoursSection />
        <FooterSection />
      </main>
    </LanguageProvider>
  );
}
