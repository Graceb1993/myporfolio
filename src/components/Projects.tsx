import React from 'react';
import { projects } from '../data';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';

const Projects: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="projects" className="relative py-10 bg-gradient-to-r from-purple-900 to-purple-800 rounded-2xl">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')] bg-cover bg-fixed opacity-10 rounded-2xl"></div>
      
      <div className="px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center text-white mb-4">Featured Projects</h2>
        <p className="text-purple-200 text-center mb-12 max-w-2xl mx-auto">
          Showcasing my latest work in web development and digital solutions
        </p>
        
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden transform transition-all duration-500 hover:scale-105 ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative h-48">
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-purple-200">{project.description}</p>
                
                <div className="mt-4 flex space-x-4">
                  <a href="#" className="inline-flex items-center text-purple-200 hover:text-white transition-colors">
                    <ExternalLink className="w-5 h-5 mr-2" />
                    View Live
                  </a>
                  <a href="#" className="inline-flex items-center text-purple-200 hover:text-white transition-colors">
                    <Github className="w-5 h-5 mr-2" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;