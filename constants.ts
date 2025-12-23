
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { OpportunityRole, Product, JournalArticle } from './types';

export const DISCORD_URL = 'https://discord.gg/yZeSS9Kj';
export const VOLUNTEER_FORM_URL = 'https://forms.gle/7oahjxtT2RccugHw8';
export const SUBSTACK_URL = 'https://tamlynstevens.substack.com/s/rewear-closet';

export const ROLES: OpportunityRole[] = [
  {
    id: 'r1',
    title: 'Writers & Researchers',
    description: 'Developing short essays, guides, and circular fashion explainers.',
    icon: React.createElement('svg', { className: 'w-6 h-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, 
      React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 1.5, d: 'M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10' })
    )
  },
  {
    id: 'r2',
    title: 'Editors & Mentors',
    description: 'Providing structural support, clarity, and mentorship for youth voices.',
    icon: React.createElement('svg', { className: 'w-6 h-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, 
      React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 1.5, d: 'M12 4.5v15m7.5-7.5h-15' })
    )
  },
  {
    id: 'r3',
    title: 'UX & Creative Input',
    description: 'Contributing to design flow, illustrations, and digital product strategy.',
    icon: React.createElement('svg', { className: 'w-6 h-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, 
      React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 1.5, d: 'M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42' })
    )
  },
  {
    id: 'r4',
    title: 'Community Moderators',
    description: 'Managing our global Discord and onboarding new contributors.',
    icon: React.createElement('svg', { className: 'w-6 h-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, 
      React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 1.5, d: 'M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z' })
    )
  }
];

// Added missing PRODUCTS constant for the shop grid
export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'The Essential Tote',
    price: 45,
    category: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
    description: 'Durable, minimal, and ethically sourced.',
    longDescription: 'A heavy-duty canvas tote designed to replace single-use plastics. Featuring reinforced stitching and an internal pocket for your small essentials.',
    features: ['Recycled Cotton', 'Reinforced Handles', 'Ethically Made']
  },
  {
    id: 'p2',
    name: 'Circular Denim Jacket',
    price: 120,
    category: 'Wearable',
    imageUrl: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&q=80&w=800',
    description: 'Upcycled denim with a modern fit.',
    longDescription: 'Each jacket is unique, constructed from salvaged denim offcuts. It represents our commitment to circularity and individual expression.',
    features: ['Upcycled Material', 'Unisex Fit', 'Zero-Waste Design']
  },
  {
    id: 'p3',
    name: 'Archival Work Shirt',
    price: 85,
    category: 'Wearable',
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    description: 'Timeless utility for the modern creator.',
    longDescription: 'Inspired by traditional workwear, this shirt is built from organic cotton twill. Designed to age beautifully and withstand years of wear.',
    features: ['Organic Cotton Twill', 'Chest Pockets', 'Corozo Buttons']
  }
];

// Added missing JOURNAL_ARTICLES constant for the editorial section
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'j1',
    title: 'The Art of Repair',
    date: 'March 15, 2025',
    excerpt: 'How visible mending is changing the way we value our garments.',
    content: 'In a world of fast fashion, the act of repairing a garment is a radical statement. Visible mending doesn\'t just fix a hole; it tells a story of care and longevity. By highlighting our repairs rather than hiding them, we celebrate the history of our clothes and reject the culture of disposability.',
    image: 'https://images.unsplash.com/photo-1582733711316-f4d18b5ef3e1?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'j2',
    title: 'Provenance of Style',
    date: 'February 28, 2025',
    excerpt: 'Tracing the origin of materials in the Global South.',
    content: 'Knowing where your clothes come from is the first step toward circularity. From the cotton fields of the Eastern Cape to the weaving sheds of Lagos, we explore the hands and histories that shape the textiles we wear every day.',
    image: 'https://images.unsplash.com/photo-1524292332606-43bc3a862048?auto=format&fit=crop&q=80&w=1200'
  }
];

export const BRAND_NAME = 'Rewear Closet';
export const BRAND_BLUE = '#1A365D';
export const BRAND_CREAM = '#FDFCF7';
