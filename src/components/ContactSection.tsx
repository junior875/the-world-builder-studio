import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Linkedin, Mail, Github, Download, MapPin, ExternalLink } from 'lucide-react';

const ContactSection = () => {
  const { t } = useI18n();

  const primaryLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/junior875' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro' },
    { icon: Mail, label: 'eduardojrizidoro@gmail.com', href: 'mailto:eduardojrizidoro@gmail.com' },
  ];

  const companyLinks = [
    { label: 'HiveGrid', href: 'https://github.com/junior875/hivegrid-sync' },
    { label: 'EYF', href: 'https://www.instagram.com/experienceyourfuture' },
    { label: 'FlexSim Brasil', href: 'https://flexsim.com.br' },
    { label: 'UNIFEI', href: 'https://unifei.edu.br' },
  ];

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono-dm text-xs uppercase tracking-[0.25em] text-primary mb-4 text-center"
          >
            {t("Let's talk", 'Vamos conversar')}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl mb-8 text-center"
          >
            {t('Open to the', 'Aberto à')}
            <br />
            <span className="italic text-muted-foreground">{t('right opportunity.', 'oportunidade certa.')}</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            <a
              href="/cv/Jose_Eduardo_Izidoro_Jr_CV.pdf"
              download="Jose_Eduardo_Izidoro_Jr_CV.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono-dm text-sm hover:bg-primary/90 transition-all"
            >
              <Download className="w-4 h-4" />
              {t('Download CV', 'Baixar CV')}
            </a>
            <a
              href="https://github.com/junior875"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary transition-all"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/jos%C3%A9-eduardo-izidoro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-mono-dm text-sm hover:border-primary/50 hover:text-primary transition-all"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 md:p-10 mb-16"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
                  {t('Contact', 'Contato')}
                </h3>
                <div className="space-y-3">
                  {primaryLinks.map((link, i) => {
                    const Icon = link.icon;
                    return (
                      <a
                        key={i}
                        href={link.href}
                        target={link.href.startsWith('mailto') ? undefined : '_blank'}
                        rel={link.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                        className="flex items-center gap-3 font-mono-dm text-sm text-muted-foreground hover:text-primary transition-colors group"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="relative">
                          {link.label}
                          <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
                        </span>
                      </a>
                    );
                  })}
                  <div className="flex items-center gap-3 font-mono-dm text-sm text-muted-foreground pt-2">
                    <MapPin className="w-4 h-4" />
                    <span>Araraquara, SP — Brazil</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono-dm text-xs uppercase tracking-wider text-muted-foreground mb-4">
                  {t('Companies', 'Empresas')}
                </h3>
                <div className="space-y-3">
                  {companyLinks.map((link, i) => (
                    <a
                      key={i}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono-dm text-sm text-muted-foreground hover:text-primary transition-colors group"
                    >
                      <span className="relative">
                        {link.label}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full" />
                      </span>
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="border-t border-border pt-8"
          >
            <p className="font-display text-xl md:text-2xl mb-2 text-center">José Eduardo Izidoro Júnior</p>
            <p className="font-mono-dm text-[10px] uppercase tracking-[0.3em] text-muted-foreground text-center">
              {t('AI Solutions Engineer · Software Engineer', 'Engenheiro de Soluções de IA · Engenheiro de Software')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
