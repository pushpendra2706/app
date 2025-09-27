import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Award, Target, Users, TrendingUp } from 'lucide-react';
import portfolioData from '../data/mockData';

const About = () => {
  const { personalInfo, technicalSkills, achievements } = portfolioData;

  const highlights = [
    {
      icon: <Award className="w-6 h-6 text-amber-600" />,
      title: "9+ Years Experience",
      description: "Proven track record in IT Service Management across enterprise environments"
    },
    {
      icon: <Target className="w-6 h-6 text-amber-600" />,
      title: "99.5% SLA Compliance",
      description: "Consistently exceeding service level agreements and customer expectations"
    },
    {
      icon: <Users className="w-6 h-6 text-amber-600" />,
      title: "Team Leadership",
      description: "Successfully led and mentored teams of 10-15 technical professionals"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-amber-600" />,
      title: "Process Innovation",
      description: "Implemented automation solutions reducing manual effort by 60%"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              About Me
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Transforming IT operations through strategic service management, 
              innovative problem-solving, and effective team leadership.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Description */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                IT Service Management Expert & Technical Leader
              </h3>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  As a seasoned IT Service Management professional with over 9 years of experience, 
                  I specialize in transforming complex IT challenges into streamlined, efficient solutions. 
                  Currently serving as a Technical Lead at Brose India Automotive Systems, I drive 
                  excellence in service delivery while leading high-performing teams.
                </p>
                <p>
                  My expertise spans across incident management, problem resolution, and process 
                  automation. I've successfully managed 500+ critical incidents, maintained 99.5% 
                  SLA compliance, and implemented innovative solutions using PowerApps and Power 
                  Automate that have significantly improved operational efficiency.
                </p>
                <p>
                  I believe in proactive problem management and continuous improvement. Through 
                  trend analysis and strategic thinking, I've helped organizations reduce incident 
                  recurrence by up to 55% and improve overall system stability by 45%.
                </p>
              </div>

              {/* Core Competencies */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-slate-900 mb-4">Core Competencies</h4>
                <div className="flex flex-wrap gap-2">
                  {technicalSkills.coreSkills.slice(0, 8).map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-amber-100 text-amber-900 hover:bg-amber-200 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Highlights */}
            <div className="space-y-6">
              {highlights.map((highlight, index) => (
                <Card key={index} className="border-l-4 border-l-amber-600 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {highlight.icon}
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-slate-900 mb-2">
                          {highlight.title}
                        </h4>
                        <p className="text-slate-600">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
              Technical Expertise
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* ITSM Tools */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  <div className="w-2 h-6 bg-amber-600 rounded-full mr-3"></div>
                  ITSM Platforms
                </h4>
                <div className="space-y-2">
                  {technicalSkills.tools.slice(0, 4).map((tool, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-slate-700">{tool}</span>
                      <div className="w-16 h-2 bg-slate-200 rounded-full">
                        <div className="h-full bg-amber-600 rounded-full" style={{width: '85%'}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Automation Tools */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  <div className="w-2 h-6 bg-green-500 rounded-full mr-3"></div>
                  Automation & Office
                </h4>
                <div className="space-y-2">
                  {technicalSkills.tools.slice(4, 8).map((tool, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-slate-700">{tool}</span>
                      <div className="w-16 h-2 bg-slate-200 rounded-full">
                        <div className="h-full bg-green-500 rounded-full" style={{width: '90%'}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Platforms */}
              <div>
                <h4 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  <div className="w-2 h-6 bg-purple-500 rounded-full mr-3"></div>
                  Platforms & Systems
                </h4>
                <div className="space-y-2">
                  {technicalSkills.platforms.slice(0, 4).map((platform, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-slate-700">{platform}</span>
                      <div className="w-16 h-2 bg-slate-200 rounded-full">
                        <div className="h-full bg-purple-500 rounded-full" style={{width: '80%'}}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;