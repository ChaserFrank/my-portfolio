import React from 'react';
import { ExternalLink } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-indigo-50/50 to-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>
        
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-lg text-gray-600">
              I'm a passionate Full-Stack Developer and Designer with a keen eye for detail and a drive for creating exceptional digital experiences. With expertise in both development and design, I bring a unique perspective to every project.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-lg shadow-sm overflow-hidden">
              <div className="aspect-video relative">
                <img 
                  src="https://plus.unsplash.com/premium_photo-1678566154673-a728037f3f00?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdlYiUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww"
                  alt="Development"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Web Development</h3>
                <p className="text-gray-600 mb-4">Crafting dynamic, responsive, and user-friendly websites with modern technologies.</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-lg shadow-sm overflow-hidden">
              <div className="aspect-video relative">
                <img 
                  src="https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3JhcGhpYyUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Design</h3>
                <p className="text-gray-600 mb-4">Crafting visually stunning graphics, sleek UI designs, and engaging multimedia content with precision and creativity.</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-lg shadow-sm overflow-hidden">
              <div className="aspect-video relative">
                <img 
                  src="https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmlkZW8lMjBlZGl0aW5nfGVufDB8fDB8fHww"
                  alt="Video Editing"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Video Editing</h3>
                <p className="text-gray-600 mb-4">Editing high-quality videos with smooth transitions, effects, and storytelling to create engaging visual content.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;