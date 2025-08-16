import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-6 py-20 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Grace Benson
        </h1>
        <h2 className="text-2xl md:text-3xl text-gray-200 mb-8">
          Frontend Developer & Humanitarian Professional
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-12">
          Passionate about creating innovative digital solutions that empower communities
          and drive positive change through technology.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center px-8 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors"
        >
          Let's Connect
          <ArrowDown className="ml-2 w-4 h-4" />
        </a>
      </div>
    </section>
  );
};

export default Hero;