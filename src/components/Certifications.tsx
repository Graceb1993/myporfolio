import React from 'react';
import { certifications } from '../data';
import { useInView } from 'react-intersection-observer';
import { Award } from 'lucide-react';

const Certifications: React.FC = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="certifications" className="relative py-10 bg-gradient-to-b from-purple-50 to-white rounded-2xl shadow-lg">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1496469888073-80de7e952517?auto=format&fit=crop&q=80')] bg-cover bg-fixed opacity-5 rounded-2xl"></div>

      <div className="px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-4">Certifications</h2>
        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
          Professional certifications and achievements
        </p>

        <div
          ref={ref}
          className="grid grid-cols-1 gap-4"
        >
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`group bg-white rounded-xl shadow-lg p-4 transform transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-purple-600 transition-colors">
                  <Award className="w-5 h-5 text-purple-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-purple-600 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-purple-600">{cert.issuer}</p>
                  <p className="text-gray-500 text-sm">{cert.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;