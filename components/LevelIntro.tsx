
import React, { useState, useEffect } from 'react';
import type { LevelTheme } from '../types';
import { generateStory } from '../services/geminiService';

interface LevelIntroProps {
  theme: LevelTheme;
  onReady: () => void;
}

const LoadingSpinner: React.FC = () => (
  <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-white"></div>
);

const LevelIntro: React.FC<LevelIntroProps> = ({ theme, onReady }) => {
  const [story, setStory] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    generateStory(theme.prompt)
      .then(setStory)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [theme.prompt]);

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center p-8 text-white text-center bg-gradient-to-b ${theme.skyColor}`}>
      <h2 className="text-5xl font-bold mb-4" style={{ fontFamily: "'Bangers', cursive", textShadow: '3px 3px 0 #000' }}>
        {theme.name}
      </h2>
      <div className="h-40 flex items-center justify-center">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <p className="text-2xl my-6 p-4 bg-black bg-opacity-30 rounded-lg">
            {story}
          </p>
        )}
      </div>
      {!isLoading && (
        <button
          onClick={onReady}
          className="mt-8 px-12 py-4 bg-green-500 text-white font-bold text-2xl rounded-full shadow-lg border-4 border-green-600 transform hover:scale-110 transition-transform duration-300 animate-pulse"
        >
          Start Race!
        </button>
      )}
    </div>
  );
};

export default LevelIntro;
