import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Globe, Github, Linkedin, Download, Menu, X } from 'lucide-react';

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
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 z-[100] h-[2px] bg-primary transition-all duration-100" style={{ width: `${progress}%` }} />

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/70 backdrop-blur-xl border-b border-border' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-mono-dm text-xs sm:text-sm tracking-widest uppercase text-foreground">
            JOSÉ EDUARDO · 23
          </a>

          <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <div className="hidden lg:flex items-center gap-5">
              {navLinks.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors relative group"
                >
                  {lang === 'en' ? link.en : link.pt}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <a
                href="https://github.com/junior875"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
                download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-all font-mono-dm text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t('CV', 'CV')}</span>
              </a>
            </div>

            <button
              onClick={toggleLang}
              className="flex items-center gap-1.5 font-mono-dm text-xs uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={lang}
                  initial={{ rotateY: 90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ display: 'inline-block' }}
                >
                  {lang === 'en' ? 'PT' : 'EN'}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-muted-foreground hover:text-primary transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
                {navLinks.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-mono-dm text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors py-2"
                  >
                    {lang === 'en' ? link.en : link.pt}
                  </a>
                ))}
                <div className="flex items-center gap-3 pt-3 border-t border-border">
                  <a
                    href="https://github.com/junior875"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span className="font-mono-dm text-xs">GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span className="font-mono-dm text-xs">LinkedIn</span>
                  </a>
                  <a
                    href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
                    download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
                    className="flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span className="font-mono-dm text-xs">{t('Download CV', 'Baixar CV')}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
