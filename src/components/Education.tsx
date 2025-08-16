import React from 'react';
import { education } from '../data';
import { useInView } from 'react-intersection-observer';
import { GraduationCap } from 'lucide-react';

const Education: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="education" className="relative py-10 bg-gradient-to-b from-gray-100 to-white rounded-2xl shadow-lg">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80')] bg-cover bg-fixed opacity-5 rounded-2xl"></div>

      <div className="px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">Education</h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          My academic journey and qualifications
        </p>

        <div ref={ref} className="grid grid-cols-1 gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`group bg-white rounded-xl shadow-lg p-6 transform transition-all duration-500 hover:shadow-xl ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-purple-600 transition-colors">
                  <GraduationCap className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold group-hover:text-purple-600 transition-colors">
                    {edu.degree}
                  </h3>
                  <p className="text-purple-600">{edu.institution}</p>
                  <p className="text-gray-500 text-sm">{edu.period}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;