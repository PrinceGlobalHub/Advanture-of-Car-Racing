
import React, { useState, useCallback } from 'react';
import { GameState, LevelTheme } from './types';
import { LEVEL_THEMES } from './constants';
import StartScreen from './components/StartScreen';
import LevelIntro from './components/LevelIntro';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.StartScreen);
  const [score, setScore] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(0);

  const theme = LEVEL_THEMES[currentLevel];

  const handleStartGame = useCallback(() => {
    setScore(0);
    setGameState(GameState.LevelIntro);
  }, []);

  const handleIntroFinished = useCallback(() => {
    setGameState(GameState.Playing);
  }, []);

  const handleGameOver = useCallback((finalScore: number) => {
    setScore(finalScore);
    setGameState(GameState.GameOver);
  }, []);

  const handlePlayAgain = useCallback(() => {
    setCurrentLevel((prevLevel) => (prevLevel + 1) % LEVEL_THEMES.length);
    setScore(0);
    setGameState(GameState.LevelIntro);
  }, []);

  const renderGameState = () => {
    switch (gameState) {
      case GameState.StartScreen:
        return <StartScreen onStart={handleStartGame} />;
      case GameState.LevelIntro:
        return <LevelIntro theme={theme} onReady={handleIntroFinished} />;
      case GameState.Playing:
        return <GameScreen theme={theme} onGameOver={handleGameOver} />;
      case GameState.GameOver:
        const isLastLevel = currentLevel === LEVEL_THEMES.length - 1;
        return <GameOverScreen score={score} onRestart={handlePlayAgain} isLastLevel={isLastLevel} />;
      default:
        return <StartScreen onStart={handleStartGame} />;
    }
  };

  return (
    <div className={`w-full h-screen bg-gradient-to-b ${theme.skyColor} flex items-center justify-center font-sans overflow-hidden`}>
      <div className="w-full max-w-4xl h-full max-h-[600px] bg-white rounded-lg shadow-2xl relative">
        {renderGameState()}
      </div>
    </div>
  );
};

export default App;
