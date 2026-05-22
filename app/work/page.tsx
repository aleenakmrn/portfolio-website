'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import Button from '@/components/Button';
import romanceImage from '../../images/Romance Scam Awareness App.png';
import desktopMockup from '../../images/Desktop Computer Mockup.png';

const WorkPage = () => {
  const projects = [
    {
      id: 'blank',
      title: 'BLANK',
      subtitle: 'Executive dysfunction support',
      description:
        'A Chrome extension designed to reduce cognitive overload for students with executive dysfunction by transforming complex assignments into structured visual workflows.',
      image: desktopMockup.src,
      tags: ['Accessibility', 'Product Design', 'Research'],
      href: '/case-studies/blank',
    },
    {
      id: 'otter-wise',
      title: 'Otter Wise',
      subtitle: 'Romance scam prevention',
      description:
        'An educational experience designed to help adults 40+ recognize and avoid romance scams through interactive learning, community support, and real-world incentives.',
      image: romanceImage.src,
      tags: ['Education', 'Safety', 'Community'],
      href: '/case-studies/otter-wise',
    },
  ];

  return (
    <main className="overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 md:pt-40 pb-32 flex items-center overflow-hidden grid-overlay">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <span className="label-small inline-block mb-4">WORK</span>
          </motion.div>

          <motion.h1
            className="headline-1 mb-8 max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <span className="gradient-text">Projects that solve</span>
            <br />
            real problems
          </motion.h1>

          <motion.p
            className="subtitle max-w-2xl mb-12 text-chrome/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            A selection of case studies that showcase my approach to design, research,
            and problem-solving. Each project tells a story of thoughtful design creating
            meaningful impact.
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 md:py-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                    <h2 className="headline-2 mb-4 group-hover:text-cyber transition-colors">
                      {project.title}
                    </h2>
                    <p className="subtitle mb-4 text-neon-pink font-mono uppercase tracking-wider text-sm">
                      {project.subtitle}
                    </p>
                    <p className="body-text mb-8">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono uppercase tracking-wider px-3 py-1 border border-chrome/30 text-chrome/70 crisp-corners"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="inline-flex items-center gap-2 text-cyber group-hover:gap-3 transition-all font-mono text-sm">
                      <span>View Case Study</span>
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
        </div>
      </section>

      {/* More Projects Coming Section */}
      <section className="py-24 md:py-32 border-t border-chrome/20 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="headline-2 mb-4">
              More <span className="text-cyber">projects</span> coming soon
            </h2>
            <p className="subtitle max-w-2xl mx-auto mb-8">
              I'm constantly working on new projects and case studies. Check back
              soon for more explorations in design, research, and problem-solving.
            </p>
            <Button href="/about" variant="secondary" size="md">
              Learn More About Me
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default WorkPage;
