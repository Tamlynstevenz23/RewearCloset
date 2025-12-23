
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#FDFCF7]">
      
      {/* What We’re Building */}
      <div className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#1A365D] mb-6">Mission</span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] mb-10 leading-tight">
              What We’re Building
            </h2>
            <div className="text-lg text-[#5D5A53] font-light leading-relaxed mb-10">
              <p className="mb-6">
                At Rewear Closet, our mission is to empower young people to engage with fashion in a conscious, creative, and tech-forward way. We believe that style isn’t just what you wear — it’s how you think, learn, and contribute.
              </p>
              <p className="mb-4 font-medium text-[#2C2A26]">We provide tools, resources, and a community where youth can:</p>
              <ul className="space-y-4 mb-6">
                <li className="flex gap-4 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A365D] mt-2.5 flex-shrink-0"></span>
                  <span>Explore sustainable and circular fashion practices through curated guides.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A365D] mt-2.5 flex-shrink-0"></span>
                  <span>Develop skills in styling, creative tech, and collaborative problem-solving.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A365D] mt-2.5 flex-shrink-0"></span>
                  <span>Collaborate globally on projects that make meaningful impact in the fashion industry.</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="relative aspect-[4/5] bg-[#F5F2EB] overflow-hidden shadow-2xl shadow-[#1A365D]/5">
            <img 
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=1200" 
              alt="Editorial fashion and sustainable materials" 
              className="w-full h-full object-cover grayscale brightness-105"
              loading="lazy"
            />
            <div className="absolute inset-0 border-[20px] border-white/10 pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* Who We’re For */}
      <div className="py-32 bg-[#1A365D] text-white overflow-hidden relative">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/clean-gray-paper.png')]"></div>
        
        <div className="px-6 md:px-12 max-w-[1400px] mx-auto text-center relative z-10">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-8">The Community</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-12">Students, Creatives, and Conscious Consumers</h2>
          <p className="max-w-3xl mx-auto text-lg text-white/80 font-light leading-relaxed mb-16">
            Whether you’re a student, designer, or fashion enthusiast, Rewear Closet gives you the tools and community to learn, create, and contribute. Contributors are credited for their work, gain skills in style, sustainability, and tech, and help shape a global youth-driven movement.
          </p>
          <div className="flex justify-center gap-12 md:gap-24 opacity-80">
             <div className="flex flex-col items-center">
               <span className="text-4xl md:text-5xl font-serif italic mb-2">Educate</span>
               <span className="text-[10px] uppercase tracking-widest font-bold">Principles</span>
             </div>
             <div className="flex flex-col items-center">
               <span className="text-4xl md:text-5xl font-serif italic mb-2">Create</span>
               <span className="text-[10px] uppercase tracking-widest font-bold">Expression</span>
             </div>
             <div className="flex flex-col items-center">
               <span className="text-4xl md:text-5xl font-serif italic mb-2">Connect</span>
               <span className="text-[10px] uppercase tracking-widest font-bold">Movement</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
