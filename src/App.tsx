import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, 
  ChevronRight, HardHat, Zap, Settings, PencilRuler, Calendar, Briefcase,
  Users, Target, Award, CheckCircle2, ArrowRight, Star, Filter, Plus,
  LayoutDashboard, FolderKanban, UserCircle, FileText, Bell, LogOut,
  TrendingUp, Clock, FileCheck, Download, Upload, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { cn } from './utils';
import { SERVICES, PROJECTS, TEAM, JOBS } from './constants';
import { Page, AdminPage, Service, Project } from './types';

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Projects', value: 'projects' },
    { label: 'Careers', value: 'careers' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled 
        ? "bg-white/80 backdrop-blur-xl shadow-lg py-3 border-b border-gray-100" 
        : "bg-transparent py-6"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center cursor-pointer group" 
            onClick={() => setPage('home')}
          >
            <div className="bg-accent p-2.5 rounded-xl mr-3 shadow-lg shadow-accent/20 group-hover:rotate-12 transition-transform duration-500">
              <HardHat className="text-white w-6 h-6" />
            </div>
            <div>
              <span className={cn(
                "text-2xl font-display font-bold block leading-none transition-colors duration-500", 
                isScrolled ? "text-primary" : "text-white"
              )}>KINICS</span>
              <span className={cn(
                "text-[9px] uppercase tracking-[0.2em] font-bold transition-colors duration-500", 
                isScrolled ? "text-accent" : "text-accent"
              )}>CONSTRUCTION</span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link, i) => (
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={link.value}
                onClick={() => setPage(link.value)}
                className={cn(
                  "text-sm font-bold tracking-wide transition-all relative group",
                  currentPage === link.value 
                    ? "text-accent" 
                    : (isScrolled ? "text-primary hover:text-accent" : "text-white/90 hover:text-white")
                )}
              >
                {link.label}
                <span className={cn(
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full",
                  currentPage === link.value ? "w-full" : "w-0"
                )}></span>
              </motion.button>
            ))}
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage('quote')}
              className="btn-primary py-2.5 px-6 text-sm"
            >
              Request Quote
            </motion.button>
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setPage('admin')}
              className={cn(
                "p-2.5 rounded-xl transition-all hover:scale-110",
                isScrolled ? "text-primary hover:bg-primary/5" : "text-white hover:bg-white/10"
              )}
              aria-label="Admin Dashboard"
            >
              <UserCircle className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setPage('admin')}
              aria-label="Admin Dashboard"
              className={cn(isScrolled ? "text-blue-900" : "text-white")}
            >
              <UserCircle className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              className={cn(isScrolled ? "text-blue-900" : "text-white")}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="md:hidden fixed inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="p-6 flex justify-between items-center border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-accent p-2.5 rounded-xl mr-3">
                  <HardHat className="text-white w-6 h-6" />
                </div>
                <div>
                  <span className="text-xl font-display font-bold block leading-none text-primary">KINICS</span>
                  <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-accent">CONSTRUCTION</span>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-primary p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex-grow overflow-y-auto px-4 py-8 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.value}
                  onClick={() => { setPage(link.value); setMobileMenuOpen(false); }}
                  className={cn(
                    "block w-full text-left px-4 py-4 text-xl font-bold rounded-xl transition-all",
                    currentPage === link.value ? "bg-blue-50 text-orange-500" : "text-blue-950 hover:bg-blue-50"
                  )}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <button 
                onClick={() => { setPage('quote'); setMobileMenuOpen(false); }}
                className="w-full bg-orange-500 text-white py-4 rounded-xl text-center font-bold text-lg shadow-lg"
              >
                Request Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-primary text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Company Info */}
          <div className="space-y-8">
            <div className="flex items-center">
              <div className="bg-accent p-2.5 rounded-xl mr-3">
                <HardHat className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-display font-bold block leading-none">KINICS</span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-accent">CONSTRUCTION</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Pioneering the future of infrastructure with precision engineering and sustainable practices. Delivering excellence across Africa since 2011.
            </p>
            <div className="flex space-x-5">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Instagram, label: 'Instagram' }
              ].map(({ Icon, label }, i) => (
                <motion.a 
                  whileHover={{ y: -5, color: '#FF6B00' }}
                  key={i} 
                  href="#" 
                  className="bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-all border border-white/5"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-bold mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-4 text-sm text-white/60">
              {['Home', 'About', 'Services', 'Projects', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => setPage(item.toLowerCase() as Page)}
                    className="hover:text-accent transition-all flex items-center group"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-accent group-hover:translate-x-1 transition-transform" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-display font-bold mb-8 relative inline-block">
              Our Expertise
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-4 text-sm text-white/60">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button 
                    onClick={() => setPage('services')}
                    className="hover:text-accent transition-all flex items-center text-left group"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-accent group-hover:translate-x-1 transition-transform" />
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-display font-bold mb-8 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-6 text-sm text-white/60">
              <li className="flex items-start group">
                <div className="bg-white/5 p-2.5 rounded-lg mr-4 group-hover:bg-accent/10 transition-colors">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <span className="pt-1">45 Adebayo St, Ado-Ekiti, Nigeria</span>
              </li>
              <li className="flex items-center group">
                <div className="bg-white/5 p-2.5 rounded-lg mr-4 group-hover:bg-accent/10 transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <span>+234 800 KINICS (546427)</span>
              </li>
              <li className="flex items-center group">
                <div className="bg-white/5 p-2.5 rounded-lg mr-4 group-hover:bg-accent/10 transition-colors">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <span>info@kinicsconstruction.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[11px] uppercase tracking-widest font-bold text-white/40">
          <p>© 2026 Kinics Construction Company. Built for Excellence.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="/sitemap.xml" className="hover:text-accent transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

import { 
  HomePage, AboutPage, ServicesPage, ProjectsPage, QuotePage, CareersPage, ContactPage 
} from './pages/PublicPages';
import { AdminDashboard } from './pages/AdminDashboard';

// --- Main App Component ---

export default function App() {
  const [page, setPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  if (page === 'admin') {
    return <AdminDashboard setMainPage={setPage} />;
  }

  const renderPage = () => {
    switch (page) {
      case 'home': return <HomePage setPage={setPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage setPage={setPage} />;
      case 'projects': return <ProjectsPage />;
      case 'quote': return <QuotePage />;
      case 'careers': return <CareersPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] bg-orange-500 text-white px-4 py-2 rounded-lg font-bold"
      >
        Skip to main content
      </a>
      <Navbar currentPage={page} setPage={setPage} />
      <main className="flex-grow" id="main-content">
        {renderPage()}
      </main>
      <Footer setPage={setPage} />
    </div>
  );
}
