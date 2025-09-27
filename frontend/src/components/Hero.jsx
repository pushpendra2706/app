import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Mail, Phone, Download } from 'lucide-react';
import portfolioData from '../data/mockData';

const Hero = () => {
  const { personalInfo } = portfolioData;

  const handleDownloadCV = () => {
    // Mock function - will be replaced with actual download functionality
    alert('CV download functionality will be implemented with backend integration');
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-amber-500/20"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto text-center lg:text-left">
          {/* Status Badge */}
          <div className="mb-6 flex justify-center lg:justify-start">
            <Badge variant="secondary" className="px-4 py-2 bg-amber-500/10 border-amber-500/20 text-amber-400">
              <div className="w-2 h-2 bg-amber-400 rounded-full mr-2 animate-pulse"></div>
              Available for New Opportunities
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="block text-white">{personalInfo.name}</span>
            <span className="block bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent mt-2">
              Technical Leader
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl lg:text-2xl text-slate-300 mb-4 font-medium">
            {personalInfo.title}
          </h2>

          {/* Experience Badge */}
          <p className="text-lg text-slate-400 mb-8">
            {personalInfo.subtitle}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-6 mb-10 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>{personalInfo.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>{personalInfo.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{personalInfo.phone}</span>
            </div>
          </div>

          {/* Summary */}
          <p className="text-lg text-slate-300 mb-10 max-w-3xl mx-auto lg:mx-0 leading-relaxed">
            {personalInfo.summary}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button 
              onClick={handleContactClick}
              size="lg" 
              className="bg-amber-600 hover:bg-amber-700 text-slate-900 px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </Button>
            <Button 
              onClick={handleDownloadCV}
              variant="outline" 
              size="lg" 
              className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-amber-500 px-8 py-3 rounded-lg font-medium transition-all duration-300"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;