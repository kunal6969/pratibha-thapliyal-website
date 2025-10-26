// FIX: Import React to resolve 'Cannot find namespace React' error.
import React from 'react';

export interface Achievement {
  year: number;
  event: string;
  result: string;
}

export interface NewsArticle {
  publication: string;
  headline: string;
  url: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: 'Training' | 'Competitions' | 'Lifestyle';
}

export interface CoachingService {
  title: string;
  description: string;
  icon: React.ReactNode;
}
