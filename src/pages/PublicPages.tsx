import React, { useState, useRef } from 'react';
import { 
  CheckCircle2, MapPin, Phone, Mail, Clock, Send, Upload, 
  Filter, ExternalLink, ChevronRight, HardHat, Zap, Settings, 
  PencilRuler, Calendar, Briefcase, Users, Target, Award,
  Search, FileText, Check, ArrowRight, Star, Linkedin, Instagram, Facebook, Twitter
} from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { cn } from '../utils';
import { Page, Service, Project } from '../types';
import { SERVICES, PROJECTS, TEAM, JOBS } from '../constants';

// Mock icon for ShieldCheck
export const ShieldCheck = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
);

export const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-primary" aria-labelledby="hero-heading">
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0 opacity-40"
        >
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000" 
            alt="Construction site" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/60 to-primary"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="flex items-center space-x-3 mb-8">
              <span className="w-12 h-1 bg-accent rounded-full"></span>
              <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs">Engineering the Future</span>
            </motion.div>
            
            <motion.h1 
              id="hero-heading"
              variants={itemVariants}
              className="text-5xl sm:text-7xl md:text-8xl font-display font-bold text-white leading-[0.9] mb-10"
            >
              BUILDING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">EXCELLENCE</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl text-white/60 mb-12 leading-relaxed max-w-2xl font-light"
            >
              Kinics Construction delivers world-class technical solutions across civil, electrical, and mechanical sectors.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap gap-6"
            >
              <button 
                onClick={() => setPage('quote')}
                className="btn-primary group"
              >
                Request Quote <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setPage('projects')}
                className="px-8 py-3 rounded-lg font-bold text-white border-2 border-white/20 hover:bg-white/10 transition-all"
              >
                Our Portfolio
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-widest text-white/40 mb-4">Discover More</span>
          <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent"></div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Projects Completed', value: '250+' },
              { label: 'Expert Engineers', value: '45+' },
              { label: 'Years Experience', value: '15+' },
              { label: 'Client Satisfaction', value: '99%' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-display font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white" aria-labelledby="about-intro-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                  alt="Kinics engineers collaborating on a technical project in a modern office" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-orange-100 rounded-2xl -z-0 hidden md:block"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-blue-100 rounded-full -z-0 hidden md:block"></div>
              
              <div className="absolute bottom-8 left-8 bg-blue-900 text-white p-6 rounded-xl shadow-xl hidden md:block max-w-[200px]">
                <Award className="w-10 h-10 text-orange-500 mb-4" />
                <p className="font-bold text-lg">ISO 9001:2015 Certified Company</p>
              </div>
            </div>

            <div>
              <h2 id="about-intro-heading" className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-4 flex items-center">
                <span className="w-8 h-[2px] bg-orange-500 mr-3"></span> Who We Are
              </h2>
              <h3 className="text-4xl font-bold text-blue-950 mb-6 leading-tight">
                Your Trusted Partner in <span className="text-orange-500">Engineering Innovation</span>
              </h3>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Kinics Construction is a multi-disciplinary engineering firm dedicated to providing high-quality technical services. We combine years of expertise with modern technology to deliver solutions that are efficient, cost-effective, and sustainable.
              </p>
              <div className="space-y-4 mb-10">
                {[
                  'Expertise across Civil, Electrical, and Mechanical domains',
                  'Commitment to safety and environmental standards',
                  'Innovative designs using state-of-the-art software',
                  'Timely project delivery and rigorous quality control'
                ].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 mr-3 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setPage('about')}
                className="text-blue-900 font-bold flex items-center group"
              >
                Learn More About Us <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="section-padding bg-surface" aria-labelledby="services-highlight-heading">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3 mb-6"
              >
                <span className="w-10 h-0.5 bg-accent"></span>
                <span className="text-accent font-bold uppercase tracking-widest text-xs">Our Expertise</span>
              </motion.div>
              <h3 id="services-highlight-heading" className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                Comprehensive Engineering <br />
                <span className="text-muted font-light italic">for a Modern World</span>
              </h3>
            </div>
            <button 
              onClick={() => setPage('services')}
              className="mt-8 md:mt-0 btn-outline"
            >
              All Services
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service, i) => {
              const Icon = { HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase }[service.icon] || Settings;
              return (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 group cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                  <div className="w-16 h-16 bg-primary text-white rounded-xl flex items-center justify-center mb-8 group-hover:bg-accent transition-colors duration-500 shadow-lg shadow-primary/20">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-primary mb-4">{service.title}</h4>
                  <p className="text-muted mb-8 leading-relaxed">{service.description}</p>
                  <div className="flex items-center text-accent font-bold text-sm group-hover:translate-x-2 transition-transform">
                    Explore Service <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-blue-950 text-white overflow-hidden relative" aria-labelledby="why-choose-us-heading">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-orange-500/10 skew-x-12 translate-x-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-orange-500 text-sm font-bold uppercase tracking-widest mb-4">Why Choose Kinics</h2>
              <h3 id="why-choose-us-heading" className="text-4xl font-bold mb-8">Excellence is Not an Act, But a Habit</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { icon: Target, title: 'Precision', desc: 'Meticulous attention to detail in every calculation and design.' },
                  { icon: Users, title: 'Expert Team', desc: 'Highly qualified engineers with decades of combined experience.' },
                  { icon: Clock, title: 'Timely Delivery', desc: 'We value your time and adhere strictly to project timelines.' },
                  { icon: ShieldCheck, title: 'Safety First', desc: 'Uncompromising commitment to safety and quality standards.' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i}>
                      <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-orange-500" />
                      </div>
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-blue-200 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border-8 border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern architectural engineering project showcasing structural precision" 
                  className="w-full h-auto"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-orange-500 p-8 rounded-2xl shadow-2xl">
                <div className="text-4xl font-bold mb-1">15+</div>
                <div className="text-sm font-bold uppercase tracking-wider">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24 bg-blue-50/50" aria-labelledby="featured-projects-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <h2 className="text-orange-600 text-sm font-bold uppercase tracking-widest mb-4">Our Portfolio</h2>
              <h3 id="featured-projects-heading" className="text-4xl font-bold text-blue-950">Engineering Feats that Define Us</h3>
            </div>
            <button 
              onClick={() => setPage('projects')}
              aria-label="View all engineering projects"
              className="mt-8 md:mt-0 text-blue-900 font-bold flex items-center group"
            >
              View All Projects <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
                  <motion.img 
                    src={project.image} 
                    alt={`${project.title} - ${project.category} engineering project by Kinics`} 
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <p className="text-white text-sm font-medium">{project.description}</p>
                  </div>
                </div>
                <h4 className="text-xl font-bold text-blue-950 group-hover:text-orange-500 transition-colors">{project.title}</h4>
                <p className="text-orange-600 text-sm font-bold uppercase tracking-wider mt-2">{project.category} Engineering</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-900 text-sm font-bold uppercase tracking-widest mb-4">Testimonials</h2>
            <h3 id="testimonials-heading" className="text-4xl font-bold text-blue-950">What Our Clients Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'John Doe', role: 'Project Manager, City Council', text: 'Kinics delivered our bridge project ahead of schedule and with exceptional quality. Their team is professional and highly skilled.' },
              { name: 'Sarah Smith', role: 'CEO, PowerGen Ltd', text: 'The electrical installations provided by Kinics were top-notch. Their attention to safety and efficiency is unmatched in the industry.' },
              { name: 'Michael Brown', role: 'Director, BuildRight Construction', text: 'We have partnered with Kinics on several projects. Their engineering designs are always innovative and practical.' },
            ].map((t, i) => (
              <div key={i} className="bg-blue-50 p-8 rounded-2xl relative">
                <div className="flex text-orange-500 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-700 italic mb-6">"{t.text}"</p>
                <div>
                  <div className="font-bold text-blue-950">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-4xl text-orange-200 font-serif">"</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500" aria-labelledby="cta-heading-home">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="cta-heading-home" className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to Start Your Next Engineering Project?</h2>
          <p className="text-white/90 text-xl mb-10 max-w-2xl mx-auto">Contact us today for a free consultation and let our experts help you bring your vision to life.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => setPage('quote')}
              aria-label="Request a quote for your engineering project"
              className="bg-blue-950 hover:bg-blue-900 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Request a Quote
            </button>
            <button 
              onClick={() => setPage('contact')}
              aria-label="Contact Kinics Construction"
              className="bg-white hover:bg-gray-100 text-blue-950 px-10 py-4 rounded-lg font-bold text-lg transition-all shadow-xl"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
// --- Shared Components ---

const PageHeader = ({ title, subtitle, bgImage }: { title: string, subtitle?: string, bgImage: string }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative py-32 flex items-center overflow-hidden">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <img 
          src={bgImage} 
          alt={title} 
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-blue-950/80"></div>
      </motion.div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold mb-6"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

// --- Pages ---

export const AboutPage = () => (
  <div>
    <PageHeader 
      title="Our Legacy" 
      subtitle="Building the foundation of modern Africa since 2011."
      bgImage="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=2000"
    />
    
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                alt="Kinics corporate headquarters" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-10 w-20 h-20 bg-accent rounded-2xl rotate-12 -z-0"></div>
            
            <div className="absolute -bottom-6 left-10 bg-primary text-white p-8 rounded-2xl shadow-2xl border border-white/10">
              <div className="text-4xl font-display font-bold text-accent mb-1">15+</div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-white/60">Years of Innovation</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="w-10 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-widest text-xs">The Kinics Story</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
              A Vision for <br />
              <span className="text-muted font-light italic">Sustainable Growth</span>
            </h2>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              Founded in 2011, Kinics Construction has evolved from a local engineering firm into a regional leader in infrastructure development. Our journey is defined by a relentless pursuit of technical excellence and a commitment to the communities we serve.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-10">
              <div className="p-6 bg-surface rounded-2xl border border-gray-100">
                <Target className="w-8 h-8 text-accent mb-4" />
                <h4 className="font-bold text-primary mb-2">Our Mission</h4>
                <p className="text-sm text-muted">To deliver innovative engineering solutions that exceed expectations.</p>
              </div>
              <div className="p-6 bg-surface rounded-2xl border border-gray-100">
                <Award className="w-8 h-8 text-accent mb-4" />
                <h4 className="font-bold text-primary mb-2">Our Vision</h4>
                <p className="text-sm text-muted">To be the most trusted engineering partner in Africa.</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div aria-labelledby="leadership-heading">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-3 mb-4">
              <span className="w-6 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-widest text-xs">Our Leadership</span>
              <span className="w-6 h-0.5 bg-accent"></span>
            </div>
            <h3 id="leadership-heading" className="text-4xl md:text-5xl font-bold text-primary">The Minds Behind Kinics</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {TEAM.filter(m => m.isLeadership).map((member, i) => (
              <motion.div 
                key={member.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl mb-8 aspect-[4/5] shadow-xl">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                    <div className="flex space-x-4 mb-4">
                      <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-accent transition-colors cursor-pointer">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white hover:bg-accent transition-colors cursor-pointer">
                        <Linkedin className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-primary mb-1">{member.name}</h4>
                <p className="text-accent font-bold uppercase tracking-widest text-[10px]">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const ServicesPage = ({ setPage }: { setPage: (p: Page) => void }) => (
  <div>
    <PageHeader 
      title="Our Expertise" 
      subtitle="Specialized engineering solutions across multiple disciplines."
      bgImage="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=2000"
    />
    
    <section className="section-padding bg-white" aria-labelledby="services-list-heading">
      <div className="max-w-7xl mx-auto">
        <h2 id="services-list-heading" className="sr-only">Our Specialized Engineering Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {SERVICES.map((service, i) => {
            const Icon = { HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase }[service.icon] || Settings;
            return (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col bg-surface rounded-3xl overflow-hidden border border-gray-100 group hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 bg-accent text-white p-4 rounded-2xl shadow-xl">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-10 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                  <p className="text-muted leading-relaxed mb-8 flex-grow">{service.description}</p>
                  <button 
                    onClick={() => setPage('quote')}
                    className="btn-outline w-full"
                  >
                    Request Consultation
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export const ProjectsPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Civil', 'Electrical', 'Mechanical', 'Design'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div>
      <PageHeader 
        title="Our Portfolio" 
        subtitle="Witness the engineering feats that define our legacy."
        bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="section-padding bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="max-w-xl text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
                <span className="w-10 h-0.5 bg-accent"></span>
                <span className="text-accent font-bold uppercase tracking-widest text-xs">Case Studies</span>
              </div>
              <h2 className="text-4xl font-bold text-primary">Delivering Impact</h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                    filter === cat 
                      ? "bg-primary text-white shadow-lg" 
                      : "text-muted hover:bg-surface"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group cursor-pointer"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={cn(
                        "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border border-white/20",
                        project.status === 'Completed' ? "bg-green-500/80 text-white" : "bg-accent/80 text-white"
                      )}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="text-accent font-bold text-[10px] uppercase tracking-widest mb-2">{project.category}</div>
                    <h4 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{project.title}</h4>
                    <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>
                    <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-2 transition-transform">
                      View Details <ArrowRight className="ml-2 w-4 h-4 text-accent" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};

export const QuotePage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader 
        title="Request a Quote" 
        subtitle="Tell us about your project and get a detailed technical proposal."
        bgImage="https://images.unsplash.com/photo-1503387762-592dee58c160?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="section-padding bg-surface">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100"
          >
            {submitted ? (
              <div className="p-20 text-center">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4">Request Submitted!</h2>
                <p className="text-muted mb-8 max-w-md mx-auto">Thank you for reaching out. Our engineering team will review your requirements and respond within 48 hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <div className="p-12 md:p-16">
                <div className="mb-12 text-center">
                  <h3 className="text-3xl font-bold text-primary mb-4">Project Details</h3>
                  <p className="text-muted">Fill out the form below to receive a comprehensive technical proposal.</p>
                </div>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Full Name</label>
                    <input type="text" required className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Company</label>
                    <input type="text" className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="Acme Corp" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Email Address</label>
                    <input type="email" required className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Phone Number</label>
                    <input type="tel" required className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="+234 ..." />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Service Category</label>
                    <select className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all appearance-none">
                      {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted">Project Description</label>
                    <textarea required rows={4} className="w-full px-6 py-4 rounded-xl bg-surface border border-transparent focus:border-accent focus:bg-white outline-none transition-all" placeholder="Describe your project requirements in detail..."></textarea>
                  </div>
                  <div className="col-span-2 pt-6">
                    <button type="submit" className="btn-primary w-full py-5 text-lg shadow-xl shadow-accent/20">
                      Send Quote Request
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export const CareersPage = () => {
  const [applied, setApplied] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Join the Team" 
        subtitle="Build your career with Africa's leading engineering firm."
        bgImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-3 mb-4">
              <span className="w-6 h-0.5 bg-accent"></span>
              <span className="text-accent font-bold uppercase tracking-widest text-xs">Opportunities</span>
              <span className="w-6 h-0.5 bg-accent"></span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-primary">Current Openings</h3>
          </div>

          <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
            {JOBS.map((job, i) => (
              <motion.div 
                key={job.id} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface p-10 rounded-3xl border border-gray-100 flex flex-col md:flex-row md:items-center justify-between hover:shadow-xl transition-all group"
              >
                <div>
                  <h4 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{job.title}</h4>
                  <div className="flex flex-wrap gap-6 text-sm text-muted font-medium">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-accent" /> {job.location}</span>
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-2 text-accent" /> {job.type}</span>
                  </div>
                </div>
                <button 
                  onClick={() => window.scrollTo({ top: document.getElementById('apply-form')?.offsetTop! - 100, behavior: 'smooth' })}
                  className="mt-8 md:mt-0 btn-primary"
                >
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>

          <div id="apply-form" className="mt-32 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-primary text-white p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              
              {applied ? (
                <div className="text-center relative z-10">
                  <div className="w-24 h-24 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-8">
                    <Check className="w-12 h-12" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Application Received!</h3>
                  <p className="text-white/60 mb-10 max-w-md mx-auto">Thank you for your interest. Our HR team will review your profile and contact you if there's a match.</p>
                  <button onClick={() => setApplied(false)} className="text-accent font-bold border-b-2 border-accent pb-1">Back to listings</button>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="text-center mb-12">
                    <h3 className="text-4xl font-bold mb-4">General Application</h3>
                    <p className="text-white/60">Don't see a perfect fit? Send us your details anyway.</p>
                  </div>
                  <form onSubmit={(e) => { e.preventDefault(); setApplied(true); }} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/60">Full Name</label>
                        <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-accent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/60">Email Address</label>
                        <input type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-accent transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/60">Position of Interest</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white outline-none focus:border-accent transition-all appearance-none">
                        {JOBS.map(j => <option key={j.id} value={j.id} className="text-black">{j.title}</option>)}
                        <option value="other" className="text-black">Other / General</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/60">Resume (PDF)</label>
                      <div className="relative">
                        <input type="file" className="hidden" id="cv-upload" />
                        <label htmlFor="cv-upload" className="w-full bg-white/5 border border-dashed border-white/20 rounded-xl px-6 py-12 flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 transition-all">
                          <Upload className="w-10 h-10 mb-4 text-accent" />
                          <span className="text-sm text-white/60">Click to upload your CV</span>
                        </label>
                      </div>
                    </div>
                    <button type="submit" className="btn-primary w-full py-5 text-lg">
                      Submit Application
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ContactPage = () => {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Get in Touch" 
        subtitle="We're here to answer your questions and discuss your projects."
        bgImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="lg:col-span-1">
              <div className="mb-12">
                <div className="inline-flex items-center space-x-3 mb-6">
                  <span className="w-10 h-0.5 bg-accent"></span>
                  <span className="text-accent font-bold uppercase tracking-widest text-xs">Contact Info</span>
                </div>
                <h3 className="text-4xl font-bold text-primary mb-6">Let's Build Something Great</h3>
                <p className="text-muted leading-relaxed">Our team is ready to provide the technical expertise your project deserves.</p>
              </div>

              <div className="space-y-10">
                {[
                  { icon: MapPin, title: 'Head Office', content: '45 Adebayo St, Ado-Ekiti, Ekiti State, Nigeria' },
                  { icon: Phone, title: 'Phone', content: '+234 800 123 4567' },
                  { icon: Mail, title: 'Email', content: 'info@kinicsconstruction.com' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-6">
                    <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary mb-1">{item.title}</h4>
                      <p className="text-muted text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-surface p-12 md:p-16 rounded-[2.5rem] border border-gray-100 shadow-sm"
              >
                {sent ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                      <Send className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-bold text-primary mb-4">Message Sent!</h3>
                    <p className="text-muted mb-10">Thank you for reaching out. We'll get back to you shortly.</p>
                    <button onClick={() => setSent(false)} className="btn-primary">Send Another Message</button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Your Name</label>
                        <input type="text" required className="w-full px-6 py-4 rounded-xl bg-white border border-gray-100 outline-none focus:border-accent transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Email Address</label>
                        <input type="email" required className="w-full px-6 py-4 rounded-xl bg-white border border-gray-100 outline-none focus:border-accent transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted">Subject</label>
                      <input type="text" required className="w-full px-6 py-4 rounded-xl bg-white border border-gray-100 outline-none focus:border-accent transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-muted">Message</label>
                      <textarea required rows={6} className="w-full px-6 py-4 rounded-xl bg-white border border-gray-100 outline-none focus:border-accent transition-all"></textarea>
                    </div>
                    <button type="submit" className="btn-primary w-full py-5 text-lg flex items-center justify-center">
                      Send Message <Send className="ml-3 w-5 h-5" />
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] w-full bg-surface relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted bg-surface">
          <div className="text-center z-10">
            <MapPin className="w-16 h-16 mx-auto mb-6 text-accent animate-bounce" />
            <h4 className="font-bold text-2xl text-primary mb-2">Visit Our Office</h4>
            <p className="text-muted">45 Adebayo St, Ado-Ekiti, Ekiti State</p>
          </div>
          <div className="absolute inset-0 opacity-20 grayscale">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.123456789!2d5.2123456789!3d7.6123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMzYnNDQuNCJOIDXCsDEyJzQ0LjQiRQ!5e0!3m2!1sen!2sng!4v1234567890" 
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};
