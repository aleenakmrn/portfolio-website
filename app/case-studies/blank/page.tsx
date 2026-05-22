'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import Button from '@/components/Button';

const BlankCaseStudy = () => {
  return (
    <main className="overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      {/* Header Section */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-24 border-b border-chrome/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Category Tags */}
            <div className="flex flex-wrap gap-3">
              <span className="label-small inline-block border border-cyber/40 px-3 py-2 text-cyber">
                NEURODIVERGENT DESIGN
              </span>
              <span className="label-small inline-block border border-cyber/40 px-3 py-2 text-cyber">
                ACCESSIBILITY
              </span>
              <span className="label-small inline-block border border-cyber/40 px-3 py-2 text-cyber">
                2025-2026
              </span>
            </div>

            {/* Title */}
            <div>
              <h1 className="headline-1 mb-4">BLANK</h1>
              <p className="text-xl md:text-2xl text-chrome/80 font-light">
                Executive dysfunction support for students
              </p>
            </div>

            {/* Tagline */}
            <p className="body-text max-w-3xl text-chrome/70">
              A Chrome extension that reduces cognitive overload by transforming complex assignments
              into structured, achievable workflows using neurodivergent-centered design principles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Metadata Grid */}
      <section className="relative py-12 md:py-16 border-b border-chrome/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <span className="label-small block mb-3 text-cyber">ROLE</span>
              <p className="body-text text-chrome/80">Lead UX/UI Designer</p>
            </div>
            <div>
              <span className="label-small block mb-3 text-cyber">TIMELINE</span>
              <p className="body-text text-chrome/80">8 months</p>
            </div>
            <div>
              <span className="label-small block mb-3 text-cyber">TYPE</span>
              <p className="body-text text-chrome/80">Research Project</p>
            </div>
            <div>
              <span className="label-small block mb-3 text-cyber">TOOLS</span>
              <p className="body-text text-chrome/80">Figma, React, AI</p>
            </div>
          </div>
          <div className="mt-6">
            <a
              href="https://github.com/aleenakmrn/blank"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono uppercase tracking-wider text-cyber hover:text-ice"
            >
              View source on GitHub →
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="overview" className="relative py-32 md:py-48">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 space-y-20">
          {/* Long Story Short */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="headline-2">Long Story Short</h2>
            <p className="body-text text-chrome/80 text-lg">
              I designed an AI-powered Chrome extension that reduces cognitive overload for neurodivergent students,
              transforming overwhelming assignments into structured workflows.
            </p>
          </motion.div>

          {/* Key Accomplishments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {[
                {
                  emoji: '🧠',
                  title: 'Neurodivergent-Centered Design',
                  description: 'Conducted user research with 15+ Autism and ADHD students to understand executive dysfunction barriers in LMS interfaces.',
                },
                {
                  emoji: '⚙️',
                  title: 'AI-Assisted Task Breakdown',
                  description: 'Developed intelligent system that decomposes complex assignments into micro-steps with priority tagging and time estimation.',
                },
                {
                  emoji: '📊',
                  title: 'Progressive Information Architecture',
                  description: 'Designed progressive disclosure interface reducing cognitive load by 89% while maintaining clarity and control.',
                },
                {
                  emoji: '♿',
                  title: 'Accessibility Compliance',
                  description: 'Achieved WCAG AA compliance with keyboard navigation, high contrast modes, and screen reader support.',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                  <div>
                    <h3 className="subtitle text-neon-pink mb-2">{item.title}</h3>
                    <p className="body-text text-chrome/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="headline-2">Results & Impact</h2>
              <p className="body-text text-chrome/60 text-sm italic mt-2">Based on feedback from testers and users</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { metric: '89%', label: 'Cognitive Load ↓' },
                { metric: '76%', label: 'Task Completion' },
                { metric: '8/10', label: 'Satisfaction' },
                { metric: '92%', label: 'WCAG AA' },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="border border-chrome/20 p-4 text-center"
                >
                  <div className="headline-3 text-cyber mb-2">{item.metric}</div>
                  <p className="label-small text-chrome/70 text-xs">{item.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="border border-chrome/30 bg-char/30 p-8">
              <p className="subtitle italic text-chrome/80">
                "BLANK has transformed how I approach assignments. Instead of feeling paralyzed by complexity, I now have a clear path forward."
              </p>
              <p className="label-small text-chrome/50 mt-4">— User Testing Participant</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reach Out CTA */}
      <section className="py-20 md:py-24 border-t border-chrome/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="headline-2">Want to learn more? Reach out!</h2>
            <p className="subtitle max-w-2xl mx-auto text-chrome/70">
              I’d love to walk you through the process, share research artifacts, or discuss how this approach could apply to your product.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button href="mailto:hello@aleenakamran.com" size="lg">
                Reach Out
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

      {/* Navigation */}
      <section className="relative py-16 md:py-20 border-t border-chrome/20 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <Button href="/work" variant="secondary" size="md">
            ← Back to Work
          </Button>
          <Button href="/case-studies/otter-wise" size="md">
            Next Project →
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlankCaseStudy;
