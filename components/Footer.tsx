'use client';
import Link from 'next/link';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import starImage from '../images/Y2k-Star-PNG-Picture.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Mail,
      href: 'mailto:hello@aleenakamran.com',
      label: 'Email',
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/aleenakamran',
      label: 'LinkedIn',
    },
    {
      icon: Github,
      href: 'https://github.com/aleenakamran',
      label: 'GitHub',
    },
    {
      icon: Twitter,
      href: 'https://twitter.com/aleenakamran',
      label: 'Twitter',
    },
  ];

  return (
    <footer className="relative bg-char border-t border-chrome/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 overflow-hidden flex-shrink-0">
                <img src={starImage.src} alt="Y2K star" className="w-full h-full object-contain" />
              </div>
              <span className="font-black text-base text-chrome">
                Aleena Kamran
              </span>
            </Link>
            <p className="text-xs text-chrome/60 font-mono uppercase tracking-wider">
              Designing thoughtful digital experiences.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-ice mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Work', href: '/work' },
                { label: 'About', href: '/about' },
                { label: 'BLANK Case Study', href: '/case-studies/blank' },
                { label: 'Otter Wise Case Study', href: '/case-studies/otter-wise' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-chrome/70 hover:text-cyber transition-colors font-mono uppercase tracking-wider"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-ice mb-4">
              Connect
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 border border-chrome/30 crisp-corners flex items-center justify-center text-chrome hover:text-cyber hover:border-cyber/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-chrome/20 pt-8">
          <p className="text-center text-xs text-chrome/50 font-mono uppercase tracking-wider">
            © {currentYear} Aleena Kamran. Designed and built with intention.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
