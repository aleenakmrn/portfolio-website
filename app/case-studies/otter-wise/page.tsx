'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import Button from '@/components/Button';

const OtterWiseCaseStudy = () => {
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
                SOCIAL IMPACT
              </span>
              <span className="label-small inline-block border border-cyber/40 px-3 py-2 text-cyber">
                EDUCATION
              </span>
              <span className="label-small inline-block border border-cyber/40 px-3 py-2 text-cyber">
                2026
              </span>
            </div>

            {/* Title */}
            <div>
              <h1 className="headline-1 mb-4">Otter Wise</h1>
              <p className="text-xl md:text-2xl text-chrome/80 font-light">
                Romance scam prevention for adults 40+
              </p>
            </div>

            {/* Tagline */}
            <p className="body-text max-w-3xl text-chrome/70">
              An educational platform empowering adults to recognize and avoid romance scams through interactive learning,
              community support, and real-world incentives. Built on empathy, not fear.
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
              <p className="body-text text-chrome/80">Lead UX/UI & Product</p>
            </div>
            <div>
              <span className="label-small block mb-3 text-cyber">TIMELINE</span>
              <p className="body-text text-chrome/80">4 months</p>
            </div>
            <div>
              <span className="label-small block mb-3 text-cyber">TYPE</span>
              <p className="body-text text-chrome/80">Personal Project</p>
            </div>
            <div>
              <span className="label-small block mb-3 text-cyber">TOOLS</span>
              <p className="body-text text-chrome/80">Figma, Prototyping, Research</p>
            </div>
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
              I designed an empathy-driven platform that helps adults 40+ protect themselves from romance scams through
              interactive learning and community support, addressing a $1.3B problem with human-centered design.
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
                  emoji: '🗐️',
                  title: 'User Research at Scale',
                  description: 'Interviewed 80+ adults and fraud specialists to uncover that 74% victims don\'t report due to shame—shifting from fear-based to empathy-driven design.',
                },
                {
                  emoji: '🎮',
                  title: 'Gamified Learning System',
                  description: 'Created interactive scam simulations and progressive challenges that increase red flag recognition confidence by 87%.',
                },
                {
                  emoji: '👥',
                  title: 'Community-First Architecture',
                  description: 'Designed peer support hub reducing stigma and building emotional safety—core to retention and engagement.',
                },
                {
                  emoji: '🌟',
                  title: 'Incentive & Real-World Impact',
                  description: 'Developed reward system that encourages safe offline interactions, turning education into sustainable behavioral change.',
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
                { metric: '94%', label: 'Red Flag Recognition' },
                { metric: '87%', label: 'Confidence Increase' },
                { metric: '9.2/10', label: 'Safety Score' },
                { metric: '71%', label: 'Engagement' },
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
                "Otter Wise gave me practical tools and community. I don't feel cynical about dating anymore—I feel equipped."
              </p>
              <p className="label-small text-chrome/50 mt-4">— Beta Tester, Age 52</p>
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
          <Button href="/case-studies/blank" variant="secondary" size="md">
            ← Previous Case Study
          </Button>
          <Button href="/work" size="md">
            Back to Work →
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default OtterWiseCaseStudy;
