
import React from 'react';
import { ObstacleType } from '../types';

export const CarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 50" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M95,35 A5,5 0 0,1 100,40 V40 A10,10 0 0,1 90,50 H10 A10,10 0 0,1 0,40 V40 A5,5 0 0,1 5,35 H15 V20 A10,10 0 0,1 25,10 H60 A5,5 0 0,1 65,15 L75,35 Z" fill="#FF5733" stroke="black" strokeWidth="2"/>
    <rect x="20" y="20" width="45" height="15" fill="#C70039" rx="5"/>
    <circle cx="20" cy="45" r="8" fill="black"/>
    <circle cx="80" cy="45" r="8" fill="black"/>
    <circle cx="20" cy="45" r="4" fill="white"/>
    <circle cx="80" cy="45" r="4" fill="white"/>
  </svg>
);

export const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 18.896l-7.416 4.517 1.48-8.279L0 9.306l8.332-1.151z"/>
  </svg>
);

export const ObstacleIcon: React.FC<{ type: ObstacleType, className?: string }> = ({ type, className }) => {
  switch (type) {
    case ObstacleType.Rock:
      return (
        <svg viewBox="0 0 50 50" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M5,45 C-5,35 5,20 15,25 C25,15 35,20 45,25 C55,30 45,45 35,45 C25,50 15,50 5,45 Z" fill="#8B4513" stroke="#5C2E00" strokeWidth="2"/>
        </svg>
      );
    case ObstacleType.Puddle:
      return (
        <svg viewBox="0 0 60 30" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M5,25 C-5,15 10,5 25,10 C40,5 55,15 55,25 C50,30 20,35 5,25 Z" fill="#4682B4" stroke="#1E90FF" strokeWidth="1"/>
        </svg>
      );
    case ObstacleType.Cactus:
        return (
            <svg viewBox="0 0 50 70" className={className} xmlns="http://www.w3.org/2000/svg">
                <path d="M25 70 V 20 A 10 10 0 0 1 35 10 H 35 A 10 10 0 0 1 45 20 V 40" stroke="#228B22" strokeWidth="5" fill="none" strokeLinecap="round"/>
                <path d="M25 40 H 15 A 10 10 0 0 0 5 50 V 60" stroke="#228B22" strokeWidth="5" fill="none" strokeLinecap="round"/>
                <rect x="22" y="10" width="6" height="60" fill="#228B22" rx="3"/>
            </svg>
        );
    case ObstacleType.Crater:
        return (
            <svg viewBox="0 0 60 30" className={className} xmlns="http://www.w3.org/2000/svg">
                <path d="M5,25 C15,5 45,5 55,25 C45,35 15,35 5,25 Z" fill="#A9A9A9" stroke="#696969" strokeWidth="2"/>
                <circle cx="20" cy="20" r="3" fill="#696969" />
                <circle cx="40" cy="18" r="2" fill="#696969" />
            </svg>
        );
    default:
      return null;
  }
};
