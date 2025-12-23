
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface OpportunityRole {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

// Added missing JournalArticle interface for editorial content
export interface JournalArticle {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: React.ReactNode;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  description: string;
  longDescription?: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState = 
  | { type: 'home' };
