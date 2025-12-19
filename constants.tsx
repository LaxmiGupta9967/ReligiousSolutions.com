
import React from 'react';
import { Scripture } from './types';

const GitaIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z M13,17h-2v-6h2V17z M13,9h-2V7h2V9z" />
    </svg>
);

const BibleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M18,2H6C4.9,2,4,2.9,4,4v16c0,1.1,0.9,2,2,2h12c1.1,0,2-0.9,2-2V4C20,2.9,19.1,2,18,2z M12,4c1.65,0,3,1.35,3,3 s-1.35,3-3,3s-3-1.35-3-3S10.35,4,12,4z M12,14h-1v-4h2v4H12z M14,14v-4h1v4H14z M9,14v-4h1v4H9z M12,20c-2.21,0-4-1.79-4-4 h8C16,18.21,14.21,20,12,20z" />
    </svg>
);

const QuranIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M19.5,3.09L15,5.55V11l4.5-2.46V3.09M21,2.05v7.41l-5.5,3v-7.4L21,2.05M4.5,3.09L9,5.55V11l-4.5-2.46V3.09M3,2.05v7.41l5.5,3v-7.4L3,2.05M12,12.5l-5.5,3v7.41l5.5-3l5.5,3v-7.41L12,12.5z" />
    </svg>
);

const ZendAvestaIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2L1 9l4 1v9H2v2h20v-2h-3v-9l4-1L12 2zm0 4.24L16.24 9H7.76L12 6.24zM10 11h4v7h-4v-7zm-3 0h2v7H7v-7zm8 0h2v7h-2v-7z" />
    </svg>
);

const GuruGranthSahibIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
    </svg>
);

const PremanandMaharajIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-4.43-.82-6.14-2.88C7.55 15.8 9.68 15 12 15s4.45.8 6.14 2.12C16.43 19.18 14.03 20 12 20z" />
    </svg>
);

export const AllIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
    </svg>
);


export const SCRIPTURES: Scripture[] = [
    { name: 'Bhagavad Gita', icon: GitaIcon },
    { name: 'Bible', icon: BibleIcon },
    { name: 'Quran', icon: QuranIcon },
    { name: 'Zend Avesta', icon: ZendAvestaIcon },
    { name: 'Guru Granth Sahib', icon: GuruGranthSahibIcon },
    { name: 'Premanand Maharaj', icon: PremanandMaharajIcon },
];

export const SCRIPTURE_ICONS: Record<string, (props: React.SVGProps<SVGSVGElement>) => React.ReactElement> = {
    'Bhagavad Gita': GitaIcon,
    'Bible': BibleIcon,
    'Quran': QuranIcon,
    'Zend Avesta': ZendAvestaIcon,
    'Guru Granth Sahib': GuruGranthSahibIcon,
    'Premanand Maharaj': PremanandMaharajIcon,
};

export const SCRIPTURE_NAMES: string[] = [
    'All', 
    'Bhagavad Gita', 
    'Bible', 
    'Quran', 
    'Zend Avesta', 
    'Guru Granth Sahib',
    'Premanand Maharaj',
];
