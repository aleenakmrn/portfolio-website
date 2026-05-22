'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import Marquee from '@/components/Marquee';
import KineticText from '@/components/KineticText';
import EditorialImage from '@/components/EditorialImage';
import Button from '@/components/Button';
import MaskedReveal from '@/components/MaskedReveal';
import InteractiveHeroHeader from '@/components/InteractiveHeroHeader';
import desktopMockup from '../images/Desktop Computer Mockup.png';

const HomePage = () => {
  const funFacts = [
    '✦ Designing for accessibility',
    '✦ Research-driven approach',
    '✦ Chronically online',
    '✦ Y2K enthusiast',
    '✦ Systems thinker',
    '✦ Motion design obsessed',
    '✦ Loves experimental UI',
    '✦ Built 2 case studies',
  ];

  const projects = [
    {
      id: 'blank',
      title: 'BLANK',
      subtitle: 'Executive dysfunction support',
      description: 'Chrome extension reducing cognitive load for neurodivergent students.',
        image: desktopMockup.src,
      href: '/case-studies/blank',
    },
    {
      id: 'otter-wise',
      title: 'Otter Wise',
      subtitle: 'Romance scam prevention',
      description: 'Educational platform empowering adults to recognize and avoid romance scams.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop',
      href: '/case-studies/otter-wise',
    },
  ];

  return (
    <main className="overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 md:pt-40 pb-32 flex items-center overflow-hidden grid-overlay">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <span className="label-small inline-block mb-4">UX/UI DESIGNER</span>
          </motion.div>

          <InteractiveHeroHeader />

          <motion.p
            className="subtitle max-w-2xl mb-12 text-chrome/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            I'm Aleena, a UX/UI designer passionate about accessibility, systems thinking,
            and creating products that truly serve their users. I blend research, strategy,
            and experimental design to build interfaces that feel both beautiful and intentional.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button href="/work" size="lg">
              View Work
            </Button>
            <Button href="/about" variant="outline" size="lg">
              About Me
            </Button>
          </motion.div>
        </div>

        {/* Animated background grid */}
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 pointer-events-none opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full stroke-ice"
            fill="none"
            strokeWidth="0.5"
          >
            <circle cx="50" cy="50" r="40" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="20" />
            <line x1="50" y1="10" x2="50" y2="90" />
            <line x1="10" y1="50" x2="90" y2="50" />
          </svg>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <section className="py-16 bg-slate/50 border-y border-chrome/20">
        <Marquee items={funFacts} speed={30} gap={60} />
      </section>

      {/* Project Showcase */}
      <section className="py-32 md:py-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <span className="label-small block mb-4">SELECTED WORK</span>
            <h2 className="headline-2">Projects that tell a story</h2>
          </motion.div>

          <div className="space-y-24 md:space-y-32">
            {projects.map((project, idx) => (
              <motion.a
                key={project.id}
                href={project.href}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group block"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
                  {/* Text side */}
                  <motion.div
                    className={idx % 2 === 1 ? 'md:order-2' : ''}
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="label-small block mb-4 text-ice">
                      Case Study {idx + 1}
                    </span>
                    <h3 className="headline-2 mb-4 group-hover:text-cyber transition-colors">
                      {project.title}
                    </h3>
                    <p className="subtitle mb-2 text-neon-pink font-mono uppercase tracking-wider text-sm">
                      {project.subtitle}
                    </p>
                    <p className="body-text mb-8">{project.description}</p>
                    <div className="inline-flex items-center gap-2 text-cyber group-hover:gap-3 transition-all font-mono text-sm">
                      <span>Explore</span>
                      <span>→</span>
                    </div>
                  </motion.div>

                  {/* Image side */}
                  <motion.div
                    className={`relative h-80 md:h-96 overflow-hidden border-thin crisp-corners ${
                      idx % 2 === 1 ? 'md:order-1' : ''
                    }`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5 }}
                  >
                    {project.id === 'blank' ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        style={{ objectPosition: '60% center' }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    ) : (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 border-thin pointer-events-none" />
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* View All Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-20 text-center"
          >
            <Button href="/work" size="lg" variant="secondary">
              View All Projects
            </Button>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-32 md:py-48 bg-slate/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center"
          >
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="label-small block mb-6">ABOUT ME</span>
              <h2 className="headline-2 mb-8">
                Design is research <span className="text-cyber">with intention</span>
              </h2>
              <p className="body-text mb-6">
                I believe that great design emerges from empathy and deep research. By
                understanding real user needs and constraints, I create solutions that feel
                intuitive, accessible, and beautifully intentional.
              </p>
              <p className="body-text mb-8">
                I specialize in accessible design, neurodivergent-centered products, and
                systems thinking. When I'm not designing, I'm exploring experimental UI,
                thinking about Y2K nostalgia, and building thoughtful systems.
              </p>
              <Button href="/about" variant="secondary" size="md">
                Read My Full Story
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96 bg-gradient-to-br from-ice/20 to-cyber/10 panel crisp-corners flex items-center justify-center"
            >
              <div className="text-center">
                <div className="text-7xl md:text-8xl font-black text-chrome/20 mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  AK
                </div>
                <p className="label-small text-ice">UX/UI Designer</p>
              </div>
              <div className="absolute inset-0 border-thin pointer-events-none crisp-corners" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 border-t border-chrome/20 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <div className="grid-overlay w-full h-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="headline-2 mb-6">
              Let's create something <span className="gradient-text">meaningful</span>
            </h2>
            <p className="subtitle mb-10 max-w-2xl mx-auto">
              Interested in working together or just want to chat about design? I'd love
              to connect.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button href="mailto:hello@aleenakamran.com" size="lg">
                Get In Touch
              </Button>
              <Button
                href="https://www.linkedin.com/in/aleena-kamran-2476b2261/"
                size="lg"
                variant="outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default HomePage;
