
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { DISCORD_URL, VOLUNTEER_FORM_URL } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="vision" className="bg-[#FDFCF7]">
      {/* Our Vision */}
      <div className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#1A365D] mb-6">Forward Looking</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-12">Our Vision</h2>
          
          <div className="max-w-4xl text-left md:text-center">
            <p className="text-xl text-[#2C2A26] font-serif italic leading-relaxed mb-12">
              Our vision is to create a global youth-led platform where sustainable fashion, personal style, and technology intersect. We imagine a world where young people can make conscious choices about what they wear, share knowledge, and collaborate on creative projects — all while building skills that matter for the future.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left mb-16">
              <div className="border-t border-[#1A365D]/10 pt-6">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A365D] mb-4">Goal 01</h4>
                <p className="text-[#5D5A53] font-light leading-relaxed">
                  Refine our educational resources and outfit recommendation tools to empower intentional choice.
                </p>
              </div>
              <div className="border-t border-[#1A365D]/10 pt-6">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A365D] mb-4">Goal 02</h4>
                <p className="text-[#5D5A53] font-light leading-relaxed">
                  Grow a network of contributors and young creatives across South Africa and the Global South.
                </p>
              </div>
              <div className="border-t border-[#1A365D]/10 pt-6">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A365D] mb-4">Goal 03</h4>
                <p className="text-[#5D5A53] font-light leading-relaxed">
                  Foster a community-driven approach to learning, mentorship, and global collaboration.
                </p>
              </div>
              <div className="border-t border-[#1A365D]/10 pt-6">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#1A365D] mb-4">Goal 04</h4>
                <p className="text-[#5D5A53] font-light leading-relaxed">
                  Make sustainable fashion accessible, fun, and actionable for conscious youth everywhere.
                </p>
              </div>
            </div>

            <p className="text-lg text-[#5D5A53] font-light leading-relaxed max-w-3xl mx-auto border-l-2 border-[#1A365D] pl-8 py-2 md:text-center md:border-l-0 md:pl-0">
              This is just the beginning — we are laying the foundation for a future where fashion, tech, and education empower the next generation of innovators and creators.
            </p>
          </div>
        </div>
      </div>

      {/* How We Work / Ethics */}
      <div id="ethics" className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh] border-t border-[#1A365D]/10">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#F5F2EB]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A365D] mb-8">Ethics & Principles</span>
           <h3 className="text-4xl font-serif mb-12 text-[#2C2A26]">How We Work</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
             <div>
               <h4 className="font-semibold text-sm uppercase tracking-wider mb-2">Youth-Led</h4>
               <p className="text-sm text-[#5D5A53] font-light">Ideas from contributors shape the platform directly.</p>
             </div>
             <div>
               <h4 className="font-semibold text-sm uppercase tracking-wider mb-2">Transparent</h4>
               <p className="text-sm text-[#5D5A53] font-light">Full credit and recognition for every contribution.</p>
             </div>
             <div>
               <h4 className="font-semibold text-sm uppercase tracking-wider mb-2">Sustainability</h4>
               <p className="text-sm text-[#5D5A53] font-light">Education and practice drive our conscious choices.</p>
             </div>
             <div>
               <h4 className="font-semibold text-sm uppercase tracking-wider mb-2">Inclusive</h4>
               <p className="text-sm text-[#5D5A53] font-light">Contribute at your pace, from anywhere.</p>
             </div>
           </div>
        </div>
        <div id="join" className="flex flex-col justify-center p-12 lg:p-24 bg-[#1A365D] text-white">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-8">Participation</span>
           <h3 className="text-4xl font-serif mb-12 text-white">Join the Movement</h3>
           <p className="text-lg text-white/80 font-light leading-relaxed mb-12">
             We are looking for writers, researchers, editors, and creative minds to help Rewear Closet grow. Contribute and build your skills in style and sustainability.
           </p>
           <div className="flex flex-col gap-4">
             <a 
                href={VOLUNTEER_FORM_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="py-4 border border-white/20 hover:border-white transition-colors text-center text-xs uppercase tracking-widest font-bold"
             >
                Volunteer Form
             </a>
             <a 
                href={DISCORD_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="py-4 border border-white/20 hover:border-white transition-colors text-center text-xs uppercase tracking-widest font-bold"
             >
                Join Discord
             </a>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
