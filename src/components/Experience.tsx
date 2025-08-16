import React from 'react';
import { experiences } from '../data';
import { useInView } from 'react-intersection-observer';
import { Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="experience" className="relative py-10 bg-white rounded-2xl shadow-lg">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&q=80')] bg-cover bg-fixed opacity-5 rounded-2xl"></div>

      <div className="px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">Professional Experience</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          A journey through my professional career and achievements
        </p>

        <div ref={ref} className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-xl shadow-xl p-8 transform transition-all duration-500 hover:shadow-2xl ${
                inView ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="absolute -left-3 top-8 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                <Briefcase className="w-3 h-3 text-white" />
              </div>

              <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{exp.title}</h3>
                  <p className="text-purple-600 text-lg mb-2">{exp.company}</p>
                  {exp.location && (
                    <p className="text-gray-500 text-sm mb-4">{exp.location}</p>
                  )}
                </div>
                <div className="md:text-right">
                  <span className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium">
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-600">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;