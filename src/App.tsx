import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Comments from './components/Comments';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <div className="container mx-auto px-6 py-10">
          <div className="grid grid-cols-1 gap-10">
            <Projects />
            <Experience />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Education />
              <Certifications />
            </div>
            <Skills />
            <Contact />
            <Comments />
          </div>
        </div>
      </main>
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; {new Date().getFullYear()} Grace Benson. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;