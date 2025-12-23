
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Logo: React.FC<{ scrolled: boolean }> = ({ scrolled }) => (
  <div className="flex flex-col items-center justify-center group leading-none">
    <div className="relative flex flex-col items-center">
      {/* "Rewear" part */}
      <span className={`text-2xl md:text-3xl font-serif font-bold tracking-tight transition-colors duration-500 ${scrolled ? 'text-[#1A365D]' : 'text-[#1A365D]'}`}>
        Rewear
      </span>
      {/* "Closet" part - italicized and slightly overlapping */}
      <span className={`text-2xl md:text-3xl font-serif italic font-medium transition-colors duration-500 -mt-2 md:-mt-3 ml-6 ${scrolled ? 'text-[#1A365D]' : 'text-[#1A365D]'}`}>
        Closet
      </span>
      {/* "since 2024" part */}
      <span className={`text-[8px] md:text-[9px] font-serif italic tracking-[0.1em] mt-1 transition-colors duration-500 ${scrolled ? 'text-[#1A365D]/60' : 'text-[#1A365D]/60'}`}>
        since 2024
      </span>
    </div>
  </div>
);

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  const textColorClass = (scrolled || mobileMenuOpen) ? 'text-[#2C2A26]' : 'text-[#1A365D]';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-in-out ${
          scrolled || mobileMenuOpen ? 'bg-[#FDFCF7]/95 backdrop-blur-md py-3 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, '');
            }}
            className="z-50 relative block transform hover:scale-[1.02] transition-transform duration-300"
          >
            <Logo scrolled={scrolled || mobileMenuOpen} />
          </a>
          
          <div className={`hidden md:flex items-center gap-10 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-500 ${textColorClass}`}>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-60 transition-opacity">Mission</a>
            <a href="#vision" onClick={(e) => handleLinkClick(e, 'vision')} className="hover:opacity-60 transition-opacity">Vision</a>
            <a href="#join" onClick={(e) => handleLinkClick(e, 'join')} className="hover:opacity-60 transition-opacity">Community</a>
          </div>

          <div className={`flex items-center gap-6 z-50 relative transition-colors duration-500 ${textColorClass}`}>
            <button 
              className={`block md:hidden focus:outline-none transition-colors duration-500 ${textColorClass}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                 </svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 bg-[#FDFCF7] z-40 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-10 text-3xl font-serif font-medium text-[#2C2A26]">
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:opacity-60 transition-opacity">Mission</a>
            <a href="#vision" onClick={(e) => handleLinkClick(e, 'vision')} className="hover:opacity-60 transition-opacity">Vision</a>
            <a href="#join" onClick={(e) => handleLinkClick(e, 'join')} className="hover:opacity-60 transition-opacity">Community</a>
          </div>
      </div>
    </>
  );
};

export default Navbar;
