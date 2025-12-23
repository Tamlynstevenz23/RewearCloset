
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { BRAND_NAME, DISCORD_URL, SUBSTACK_URL } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const [email, setEmail] = useState('');

  return (
    <footer className="bg-[#F5F2EB] pt-24 pb-12 px-6 text-[#5D5A53] border-t border-[#1A365D]/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        
        <div className="md:col-span-4">
          <h4 className="text-3xl font-serif text-[#2C2A26] mb-8">{BRAND_NAME}</h4>
          <p className="max-w-xs font-light leading-relaxed mb-8">
            The new standard in circular fashion. Youth-led, tech-powered, and rooted in the Global South.
          </p>
          <div className="flex gap-6">
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-[#1A365D] hover:opacity-60">Substack</a>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-xs font-bold uppercase tracking-widest text-[#1A365D] hover:opacity-60">Discord</a>
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-semibold text-[#2C2A26] mb-8 tracking-widest text-[10px] uppercase">Movement</h4>
          <ul className="space-y-4 text-xs tracking-widest uppercase">
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#1A365D] transition-colors">Our Mission</a></li>
            <li><a href="#vision" onClick={(e) => onLinkClick(e, 'vision')} className="hover:text-[#1A365D] transition-colors">The Vision</a></li>
            <li><a href="#ethics" onClick={(e) => onLinkClick(e, 'ethics')} className="hover:text-[#1A365D] transition-colors">How We Work</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-semibold text-[#2C2A26] mb-8 tracking-widest text-[10px] uppercase">Engage</h4>
          <ul className="space-y-4 text-xs tracking-widest uppercase">
            <li><a href="#join" onClick={(e) => onLinkClick(e, 'join')} className="hover:text-[#1A365D] transition-colors">Volunteer</a></li>
            <li><a href="#" className="hover:text-[#1A365D] transition-colors">Contact</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-semibold text-[#2C2A26] mb-8 tracking-widest text-[10px] uppercase">Subscribe</h4>
          <div className="flex flex-col gap-6">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent border-b border-[#1A365D]/20 py-2 text-sm outline-none focus:border-[#1A365D] transition-colors placeholder-[#A8A29E] text-[#2C2A26]" 
            />
            <button className="self-start text-[10px] font-bold uppercase tracking-[0.3em] text-[#1A365D] hover:opacity-60 transition-opacity">
              Sign Up for Updates
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto mt-20 pt-8 border-t border-[#1A365D]/5 flex justify-between items-center text-[8px] uppercase tracking-[0.4em] opacity-40">
        <p>© 2025 Rewear Closet</p>
        <p>Built with intent.</p>
      </div>
    </footer>
  );
};

export default Footer;
