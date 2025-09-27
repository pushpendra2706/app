import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink, ArrowUp } from 'lucide-react';
import portfolioData from '../data/mockData';

const Footer = () => {
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const quickLinks = [
    { label: 'About Me', section: 'about' },
    { label: 'Experience', section: 'experience' },
    { label: 'Projects', section: 'projects' },
    { label: 'Contact', section: 'contact' }
  ];

  const services = [
    'IT Service Management',
    'Incident Management',
    'Process Automation',
    'Team Leadership',
    'ITIL Implementation',
    'Problem Resolution'
  ];

  return (
    <footer className="bg-slate-900 text-white relative">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                PP
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">
                  Pushpendra Pandey
                </h3>
                <p className="text-slate-400 text-sm">
                  Technical Lead - ITSM
                </p>
              </div>
            </div>
            
            <p className="text-slate-400 leading-relaxed">
              Transforming IT operations through strategic service management, 
              innovative problem-solving, and effective team leadership.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 bg-slate-800 hover:bg-amber-600 rounded-lg transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-center w-10 h-10 bg-slate-800 hover:bg-amber-600 rounded-lg transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.section)}
                  className="block text-slate-400 hover:text-white transition-colors hover:translate-x-1 transform duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Expertise</h4>
            <div className="space-y-3">
              {services.map((service, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <span className="text-slate-400 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm mb-1">Email</p>
                  <a 
                    href={`mailto:${personalInfo.email}`}
                    className="text-white hover:text-amber-400 transition-colors break-all"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm mb-1">Phone</p>
                  <a 
                    href={`tel:${personalInfo.phone}`}
                    className="text-white hover:text-amber-400 transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-400 text-sm mb-1">Location</p>
                  <span className="text-white">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            {/* Availability Status */}
            <div className="bg-amber-900/30 border border-amber-700/50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                <span className="text-amber-400 font-medium text-sm">Available for Work</span>
              </div>
              <p className="text-slate-400 text-xs">
                Open to new opportunities and consulting projects
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm">
              <p>© 2024 Pushpendra Pandey. All rights reserved.</p>
            </div>

            <div className="flex items-center space-x-6">
              <span className="text-slate-400 text-sm">
                Built with React & FastAPI
              </span>
              
              {/* Back to Top Button */}
              <button
                onClick={scrollToTop}
                className="flex items-center justify-center w-10 h-10 bg-slate-800 hover:bg-amber-600 rounded-lg transition-all duration-300 transform hover:scale-110"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-amber-600/10 to-transparent rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-amber-600/10 to-transparent rounded-full"></div>
      </div>
    </footer>
  );
};

export default Footer;