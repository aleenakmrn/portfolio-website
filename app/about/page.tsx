'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import Button from '@/components/Button';

const AboutPage = () => {
  const timelineItems = [
    {
      year: '2020',
      title: 'Started Design Journey',
      description: 'Discovered my passion for UX design through freelance projects.',
    },
    {
      year: '2021',
      title: 'Deep Dive into Research',
      description: 'Focused on user research methodologies and accessibility standards.',
    },
    {
      year: '2022',
      title: 'Product Design Role',
      description: 'Led design for multiple B2C and B2B products, emphasizing neurodivergent-centered design.',
    },
    {
      year: '2024',
      title: 'Independent Designer',
      description: 'Building portfolio with two comprehensive case studies on accessibility and safety.',
    },
  ];

  const skills = [
    { category: 'Design', items: ['UX/UI Design', 'User Research', 'Accessibility (WCAG AA)', 'Design Systems'] },
    { category: 'Tools', items: ['Figma', 'Framer', 'Adobe XD', 'Prototyping'] },
    { category: 'Specialties', items: ['Neurodivergent Design', 'Safety-First UX', 'Data Visualization', 'Motion Design'] },
    { category: 'Tech', items: ['HTML/CSS', 'React', 'TypeScript', 'Tailwind CSS'] },
  ];

  const interests = [
    'Y2K Design Nostalgia',
    'Experimental Typography',
    'Accessible Technology',
    'Research-Driven Design',
    'Motion & Animation',
    'Design Ethics',
    'Community Building',
    'Cinema & Photography',
  ];

  return (
    <main className="overflow-x-hidden">
      <ScrollProgress />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-start">
            {/* Left: Headline and Intro */}
            <div className="lg:col-span-3">
              <motion.h1
                className="headline-1 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                I'm Aleena – I design for accessibility, clarity, and inclusion.
              </motion.h1>

              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <p className="text-xl md:text-2xl text-chrome/80 font-light">
                  Growing up with neurodivergent perspectives taught me that design isn't about making beautiful things—it's about making things that work for everyone. I'm obsessed with research, user empathy, and building systems that reduce cognitive load.
                </p>

                <p className="body-text text-chrome/80 max-w-2xl">
                  I've spent the last few years diving deep into accessibility standards, neurodivergent-centered design, and creating digital products that genuinely serve their users. My approach is always research-driven, intentional, and human-first.
                </p>
              </motion.div>
            </div>

            {/* Right: Portrait Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="lg:col-span-2 relative"
            >
              <div className="relative w-full h-80 md:h-96">
                {/* Subtle glow background */}
                <div className="absolute -inset-4 bg-gradient-to-br from-neon-pink/15 via-cyber/10 to-ice/15 rounded-2xl blur-2xl opacity-40 pointer-events-none" />
                
                {/* Image with rounded corners */}
                <div className="relative h-full w-full rounded-2xl overflow-hidden border border-chrome/20">
                  <img
                    src="/8196311350400715223.jpeg"
                    alt="Aleena Kamran"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 35%' }}
                  />
                  
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-neon-pink/5 via-transparent to-cyber/5 pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 md:py-32 border-t border-chrome/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="label-small block mb-4">WORK & FOCUS</span>
            <h2 className="headline-2 mb-10">Specialties</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {[
              { title: 'Neurodivergent-Centered Design', desc: 'Creating systems that reduce cognitive load and serve ADHD, autism, and other neurodivergent users' },
              { title: 'Accessibility & Compliance', desc: 'WCAG AA standards, user research with underrepresented groups, inclusive design practices' },
              { title: 'Research-Driven Design', desc: 'User interviews, journey mapping, data analysis, and insights that inform every decision' },
              { title: 'Design Systems & Patterns', desc: 'Building scalable, maintainable systems that keep products consistent and accessible' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="subtitle text-ice mb-2">{item.title}</h4>
                <p className="body-text text-chrome/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-slate/20 border-t border-chrome/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="label-small block mb-4">MY APPROACH</span>
            <h2 className="headline-2 mb-10">Core Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { symbol: '◆', title: 'Design for Clarity', desc: 'Remove friction, reduce cognitive load, make every interaction intuitive' },
              { symbol: '◇', title: 'Prioritize Inclusion', desc: 'Build for neurodivergent users, people with disabilities, and underrepresented groups' },
              { symbol: '✦', title: 'Research First', desc: 'Let real users and data guide decisions, not assumptions' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl text-neon-pink mb-4">{item.symbol}</div>
                <h4 className="subtitle text-off-white mb-2">{item.title}</h4>
                <p className="body-text text-chrome/70">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="py-24 md:py-32 border-t border-chrome/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="label-small block mb-4">BEYOND DESIGN</span>
            <h2 className="headline-2">What I'm passionate about</h2>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {interests.map((interest, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="border border-ice/50 px-6 py-3 crisp-corners hover:border-cyber hover:bg-cyber/5 transition-all cursor-default"
              >
                <span className="label-small text-ice">{interest}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 border-t border-chrome/10 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="headline-2 mb-6">
              Want to <span className="gradient-text">collaborate</span>?
            </h2>
            <p className="subtitle mb-10 max-w-2xl mx-auto">
              I'm always interested in projects that prioritize research, accessibility, and
              thoughtful design. Let's create something meaningful together.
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

export default AboutPage;
