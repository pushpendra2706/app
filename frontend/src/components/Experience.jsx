import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Building2, Calendar, MapPin, Trophy } from 'lucide-react';
import portfolioData from '../data/mockData';

const Experience = () => {
  const { workExperience } = portfolioData;

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Professional Experience
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A progressive career journey in IT Service Management, leading teams and 
              delivering excellence across enterprise environments.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 lg:left-1/2 lg:transform lg:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-800"></div>

            <div className="space-y-12">
              {workExperience.map((job, index) => (
                <div key={job.id} className={`relative ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex items-center`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-4 lg:left-1/2 lg:transform lg:-translate-x-1/2 w-8 h-8 bg-white border-4 border-amber-600 rounded-full z-10 flex items-center justify-center">
                    <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
                  </div>

                  {/* Content Card */}
                  <div className={`ml-16 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-l-amber-600">
                      <CardHeader>
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex-1">
                            <CardTitle className="text-xl font-bold text-slate-900 mb-2">
                              {job.position}
                            </CardTitle>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Building2 className="w-4 h-4" />
                                <span className="font-medium">{job.company}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{job.duration}</span>
                              </div>
                              {job.location && (
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{job.location}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <Badge variant="secondary" className="bg-amber-100 text-amber-900">
                            {index === 0 ? 'Current' : 'Previous'}
                          </Badge>
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        {/* Key Responsibilities */}
                        <div>
                          <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                            <div className="w-1 h-5 bg-amber-600 rounded-full mr-2"></div>
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2">
                            {job.responsibilities.map((responsibility, idx) => (
                              <li key={idx} className="text-slate-700 text-sm leading-relaxed">
                                <span className="inline-block w-1.5 h-1.5 bg-slate-400 rounded-full mr-3"></span>
                                {responsibility}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Achievements */}
                        {job.achievements && job.achievements.length > 0 && (
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-3 flex items-center">
                              <Trophy className="w-4 h-4 text-orange-500 mr-2" />
                              Key Achievements
                            </h4>
                            <div className="space-y-2">
                              {job.achievements.map((achievement, idx) => (
                                <div key={idx} className="bg-orange-50 border-l-3 border-l-orange-400 p-3 rounded-r">
                                  <span className="text-slate-700 text-sm font-medium">{achievement}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Progression Summary */}
          <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              Career Progression Highlights
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">9+</div>
                <div className="text-slate-700 text-sm font-medium">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                <div className="text-slate-700 text-sm font-medium">Incidents Managed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
                <div className="text-slate-700 text-sm font-medium">Team Members Led</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">99.5%</div>
                <div className="text-slate-700 text-sm font-medium">SLA Compliance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;