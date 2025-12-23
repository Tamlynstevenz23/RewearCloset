
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { DISCORD_URL } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#FDFCF7] flex flex-col justify-center items-center px-6 text-center">
      <div className="max-w-4xl animate-fade-in-up">
        <span className="block text-xs font-bold uppercase tracking-[0.3em] text-[#1A365D] mb-8">
          Established 2025
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-normal text-[#2C2A26] leading-[1.1] mb-10">
          Rewear Closet — Youth-Led Fashion-Tech for a <span className="italic text-[#1A365D]">Conscious Future</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-12">
          Empowering young people to engage mindfully with fashion, explore the circular economy, and build skills in sustainable style.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href={DISCORD_URL} 
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 bg-[#1A365D] text-white rounded-none text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#2A4365] transition-all duration-300"
          >
            Join Our Community
          </a>
          <a 
            href="#join"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('join');
              if (el) window.scrollTo({ top: el.offsetTop - 85, behavior: 'smooth' });
            }}
            className="px-10 py-5 border border-[#1A365D] text-[#1A365D] rounded-none text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#1A365D]/5 transition-all duration-300"
          >
            Explore Opportunities
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-[#1A365D]/20">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
