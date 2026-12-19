import { MotionConfig } from 'framer-motion';
import { I18nProvider } from '@/lib/i18n';
import { ThemeProvider } from '@/lib/theme';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import SystemsSection from '@/components/SystemsSection';
import ExperienceSection from '@/components/ExperienceSection';
import PhotosSection from '@/components/PhotosSection';
import PersonalSection from '@/components/PersonalSection';
import BiaSection from '@/components/BiaSection';
import EvaSection from '@/components/EvaSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  return (
    // reducedMotion="user": with "reduce motion" on in the OS, every framer
    // animation skips its movement and only keeps opacity changes.
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <I18nProvider>
          <CustomCursor />
          <Navbar />
          <main>
            <HeroSection />
            <ProjectsSection />
            <SystemsSection />
            <ExperienceSection />
            <PhotosSection />
            <PersonalSection />
            <BiaSection />
            <EvaSection />
            <AboutSection />
            <ContactSection />
          </main>
        </I18nProvider>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default Index;
