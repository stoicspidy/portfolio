import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, Zap, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden"
      style={{ borderTop: '1px solid rgba(0,245,255,0.1)' }}
    >
      {/* Decorative top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.5), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <motion.div
              className="flex items-center gap-2 mb-4"
              whileHover={{ x: 2 }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)' }}
              >
                <Zap size={18} className="text-cyan-400" />
              </div>
              <span className="text-lg font-bold">
                <span className="neon-text">RAGURAM</span>
                <span className="text-slate-400 font-light">.dev</span>
              </span>
            </motion.div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Computer Science Engineering student building at the intersection of AI, IoT, and
              modern software development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Achievements', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-500 hover:text-cyan-400 text-sm transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-cyan-400/40">▸</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Connect</h4>
            <div className="space-y-3">
              {[
                { icon: <Github size={16} />, label: 'GitHub – stoicspidy', href: 'https://github.com/stoicspidy' },
                { icon: <Linkedin size={16} />, label: 'LinkedIn', href: 'https://linkedin.com/in/raguram-a-2316ba375' },
                { icon: <Mail size={16} />, label: 'arraguram2006@gmail.com', href: 'mailto:arraguram2006@gmail.com' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-500 hover:text-white transition-colors text-sm group"
                  whileHover={{ x: 3 }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center group-hover:border-cyan-400/40 transition-all"
                    style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {social.icon}
                  </div>
                  {social.label}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-slate-600 text-xs font-mono flex items-center gap-1.5">
            Crafted with <Heart size={12} className="text-red-400" fill="currentColor" /> by{' '}
            <span className="text-cyan-400">RAGURAM A</span> © {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-3">
            <span className="text-slate-600 text-xs font-mono">React · Node.js · MongoDB</span>
            <motion.button
              onClick={scrollToTop}
              className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
