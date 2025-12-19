import type React from 'react';

export enum Page {
  Home = 'Home',
  Results = 'Results',
  About = 'About',
  Learn = 'Learn',
  History = 'History',
  Contact = 'Contact',
}

export interface Scripture {
  name: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export interface GuidanceItem {
  scripture: string;
  verse: string;
  text: string;
  explanation: string;
}

export interface GuidanceResult {
  question: string;
  guidance: GuidanceItem[];
}

export interface HistoryEntry {
  id: string;
  problem: string;
  scripture: string;
  results: GuidanceResult[];
  timestamp: number;
}
