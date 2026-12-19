import { useEffect, useState, useRef } from 'react';
import { useI18n } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';
import { motion, AnimatePresence, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon, Globe, Github, Linkedin, Download, Menu, X } from 'lucide-react';
import { ScrambleText } from '@/components/motion/ScrambleText';

const navLinks = [
  { en: 'Work', pt: 'Trabalhos', href: '#projects' },
  { en: 'Systems', pt: 'Sistemas', href: '#systems' },
  { en: 'Experience', pt: 'Experiência', href: '#experience' },
  { en: 'About', pt: 'Sobre', href: '#about' },
  { en: 'Contact', pt: 'Contato', href: '#contact' },
];

const Navbar = () => {
  const { lang, toggleLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const lastScrollY = useRef(0);

  const navY = useMotionValue(0);
  const springY = useSpring(navY, { stiffness: 300, damping: 30 });

  // Reading progress: a motion value, so scrolling never re-renders the navbar.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);
      navY.set(currentY > lastScrollY.current && currentY > 100 && !mobileMenuOpen ? -80 : 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen, navY]);

  // Scroll spy: the section crossing a thin band around the middle of the
  // viewport is the active one.
  useEffect(() => {
    const ids = navLinks.map((link) => link.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        setActiveSection(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left bg-gradient-to-r from-primary via-primary to-primary/50"
        style={{
          scaleX: progress,
          boxShadow: '0 0 10px hsl(var(--primary)), 0 0 20px hsl(var(--primary) / 0.6)'
        }}
      />

      <motion.nav 
        style={{ y: springY }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-background/60 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.1)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-16 flex items-center justify-between relative">
            <motion.a 
              href="#" 
              className="font-mono-dm text-xs sm:text-sm tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-medium">JOSÉ EDUARDO</span>
              <span className="text-muted-foreground ml-2">· 23</span>
            </motion.a>

            <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link, i) => {
                  const active = activeSection === link.href.slice(1);
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      aria-current={active ? 'location' : undefined}
                      className={`relative px-3 py-2 font-mono-dm text-xs uppercase tracking-wider hover:text-foreground transition-colors duration-300 group ${
                        active ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <ScrambleText
                        trigger="hover"
                        text={lang === 'en' ? link.en : link.pt}
                        className="relative"
                      />
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-[60%] opacity-0 group-hover:opacity-100" />
                    </motion.a>
                  );
                })}
              </div>

              <div className="hidden sm:flex items-center gap-1 ml-2 pl-4 border-l border-border/50">
                <motion.a
                  href="https://github.com/junior875"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
                  download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
                  className="flex items-center gap-1.5 px-3 py-1.5 ml-1 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-300 font-mono-dm text-xs border border-primary/20"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{t('CV', 'CV')}</span>
                </motion.a>
              </div>

              <div className="flex items-center gap-1">
                <motion.button
                  onClick={toggleLang}
                  className="flex items-center justify-center gap-1.5 w-9 h-9 rounded-lg font-mono-dm text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Globe className="w-3.5 h-3.5" />
                </motion.button>

                <motion.button
                  onClick={toggleTheme}
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all duration-300"
                  whileHover={{ scale: 1.05, rotate: 15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={theme}
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>

                <motion.button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mobileMenuOpen ? 'close' : 'menu'}
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 90 }}
                      transition={{ duration: 0.15 }}
                    >
                      {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden bg-background/80 backdrop-blur-2xl border-b border-white/[0.08] overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="font-mono-dm text-sm uppercase tracking-wider text-muted-foreground hover:text-foreground hover:bg-white/[0.03] transition-all duration-300 py-3 px-3 rounded-lg"
                  >
                    {lang === 'en' ? link.en : link.pt}
                  </motion.a>
                ))}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-2 pt-4 mt-2 border-t border-border/50"
                >
                  <a
                    href="https://github.com/junior875"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span className="font-mono-dm text-xs">GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span className="font-mono-dm text-xs">LinkedIn</span>
                  </a>
                  <a
                    href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
                    download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all border border-primary/20"
                  >
                    <Download className="w-4 h-4" />
                    <span className="font-mono-dm text-xs">{t('CV', 'CV')}</span>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
