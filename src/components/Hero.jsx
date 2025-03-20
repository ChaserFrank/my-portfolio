import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-16">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
              Full-Stack 
              Developer & Designer
            </h1>
            <p className="text-xl text-gray-600">
              Crafting beautiful, functional, and user-friendly digital experiences through code and design.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#projects"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300"
              >
                View My Work
                <ArrowRight className="ml-2" size={20} />
              </a>
              <a 
                href="#contact"
                className="inline-flex items-center px-6 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
              >
                Let's Talk
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="w-90 h-100 aspect-square rounded-full bg-gradient-to-br from-indigo-100 to-purple-100">
              <img 
                src="./src/assets/this.jpg"
                alt="Profile"
                className="w-full h-full object-cover rounded-full shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;