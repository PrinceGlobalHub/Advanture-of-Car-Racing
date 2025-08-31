
import React from 'react';

interface GameOverScreenProps {
  score: number;
  isLastLevel: boolean;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, isLastLevel, onRestart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-gray-700 to-gray-900 text-white text-center">
      <h2 className="text-6xl font-bold mb-4" style={{ fontFamily: "'Bangers', cursive", textShadow: '4px 4px 0 #000' }}>
        {isLastLevel ? "You Won!" : "Level Complete!"}
      </h2>
      <p className="text-3xl mb-2">Final Score</p>
      <p className="text-7xl font-bold mb-8 text-yellow-400">{score}</p>
      <button
        onClick={onRestart}
        className="px-12 py-4 bg-blue-500 text-white font-bold text-2xl rounded-full shadow-lg border-4 border-blue-600 transform hover:scale-110 transition-transform duration-300"
      >
        {isLastLevel ? "Play Again From Start" : "Next Adventure"}
      </button>
       {isLastLevel && <p className="mt-4 text-lg">You have completed all the adventures!</p>}
    </div>
  );
};

export default GameOverScreen;
