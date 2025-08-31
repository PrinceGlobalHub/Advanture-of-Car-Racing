
import React from 'react';
import { CarIcon } from './icons';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-blue-400 to-blue-600 text-white text-center">
      <h1 className="text-6xl font-bold tracking-wider" style={{ fontFamily: "'Bangers', cursive", textShadow: '4px 4px 0 #000' }}>
        Adventure Racers
      </h1>
      <CarIcon className="w-48 h-24 my-8 animate-bounce" />
      <p className="text-xl mb-8">Get ready for an exciting race!</p>
      <button
        onClick={onStart}
        className="px-12 py-4 bg-yellow-400 text-gray-800 font-bold text-2xl rounded-full shadow-lg border-4 border-yellow-500 transform hover:scale-110 transition-transform duration-300"
      >
        Start Game
      </button>
    </div>
  );
};

export default StartScreen;
