import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ExternalLink, Github, Zap, Workflow, TrendingUp } from 'lucide-react';
import portfolioData from '../data/mockData';

const Projects = () => {
  const { projects } = portfolioData;

  const getProjectIcon = (type) => {
    switch (type) {
      case 'Internal Tool':
        return <Zap className="w-6 h-6 text-amber-600" />;
      case 'Process Automation':
        return <Workflow className="w-6 h-6 text-amber-600" />;
      case 'Process Improvement':
        return <TrendingUp className="w-6 h-6 text-amber-600" />;
      default:
        return <Zap className="w-6 h-6 text-amber-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Production':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Ongoing':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section id="projects" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Key Projects & Initiatives
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Innovative solutions and process improvements that have transformed 
              IT operations and enhanced team productivity.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="h-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 bg-white">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      {getProjectIcon(project.type)}
                      <div>
                        <Badge variant="outline" className={`text-xs ${getStatusColor(project.status)}`}>
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs bg-slate-100 text-slate-700">
                      {project.type}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 leading-tight">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Description */}
                  <p className="text-slate-700 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="outline" className="text-xs bg-amber-50 text-amber-800 border-amber-200">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Key Achievements</h4>
                    <div className="space-y-2">
                      {project.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <div className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-slate-700 leading-relaxed">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex space-x-3">
                      <button className="flex-1 flex items-center justify-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Details
                      </button>
                      {project.id <= 2 && (
                        <button className="flex items-center justify-center px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm">
                          <Github className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Impact Summary */}
          <div className="mt-16 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-white">
            <div className="text-center mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                Overall Project Impact
              </h3>
              <p className="text-slate-300 max-w-2xl mx-auto">
                Transforming IT operations through innovative automation and process improvements
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold mb-2">60%</div>
                <div className="text-slate-300 text-sm font-medium">Reduction in Manual Effort</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold mb-2">40%</div>
                <div className="text-slate-300 text-sm font-medium">Faster Issue Resolution</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold mb-2">55%</div>
                <div className="text-slate-300 text-sm font-medium">Fewer Repeat Incidents</div>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold mb-2">99.2%</div>
                <div className="text-slate-300 text-sm font-medium">SLA Compliance</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <p className="text-lg text-slate-600 mb-6">
              Interested in learning more about these projects or discussing potential collaborations?
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center px-8 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
            >
              Let's Connect
              <ExternalLink className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;