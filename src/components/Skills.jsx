import React from 'react';
import { ExternalLink } from 'lucide-react';

const Skills = () => {
  const skills = {
    'Web Development': {
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHdlYiUyMGRldmVsb3BtZW50JTIwYW5kJTIwZGVzaWdufGVufDB8fDB8fHww',
      skills: [
        'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS',
        'Node.js', 'Express.js', 'RESTful APIs', 'Supabase', 'Database Design'
      ],
      description: 'Building full-stack web applications with modern technologies, from responsive frontends to scalable backend systems.',
      siteLink: 'https://example.com/mywebsite'
    },
    'Design Tools': {
      image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3JhcGhpYyUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D',
      skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro',],
      description: 'Creating professional designs and visual content.',
      designLink: 'https://design.example.com/portfolio'
    }
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-indigo-50/50 via-purple-50/50 to-pink-50/50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Skills & Expertise</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, data]) => (
            <div key={category} className="bg-gradient-to-br from-white to-indigo-50/30 rounded-lg shadow-sm overflow-hidden">
              <div className="aspect-video relative">
                <img
                  src={data.image}
                  alt={category}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-4">{category}</h3>
                <p className="text-gray-600 mb-4">{data.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {data.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gradient-to-r from-indigo-50 to-purple-50 text-gray-700 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {data.siteLink && category === 'Web Development' && (
                  <div className="mt-2">
                    <a
                      href={data.siteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      Visit My Site
                    </a>
                  </div>
                )}

                {data.designLink && category === 'Design Tools' && (
                  <div className="mt-2">
                    <a
                      href={data.designLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View My Designs
                    </a>
                  </div>
                )}

                {data.portfolioImages && (
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    {data.portfolioImages.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`Portfolio ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
