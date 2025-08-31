
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { LevelTheme, GameObject } from '../types';
import { LANES, TRACK_LENGTH, CAR_WIDTH, CAR_HEIGHT } from '../constants';
import { CarIcon, StarIcon, ObstacleIcon } from './icons';

interface GameScreenProps {
  theme: LevelTheme;
  onGameOver: (score: number) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ theme, onGameOver }) => {
  const [carLane, setCarLane] = useState(1); // 0, 1, 2
  const [score, setScore] = useState(0);
  const [progress, setProgress] = useState(0);
  const [gameObjects, setGameObjects] = useState<GameObject[]>([]);
  const [isHit, setIsHit] = useState(false);
  
  const gameLoopRef = useRef<number>();
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef(0);
  const speedRef = useRef(5);

  // Fix: Refactored game object generation to simplify logic and fix the error.
  // The logic from generateGameObjects and its corresponding useEffect have been combined.
  useEffect(() => {
    const objects: GameObject[] = [];
    for (let i = 0; i < 50; i++) {
        const type = Math.random() > 0.3 ? 'collectible' : 'obstacle';
        objects.push({
            id: i,
            x: 2000 + i * (TRACK_LENGTH / 50) + (Math.random() - 0.5) * 200,
            y: Math.floor(Math.random() * 3),
            type: type,
            obstacleType: type === 'obstacle' ? theme.obstacleTypes[Math.floor(Math.random() * theme.obstacleTypes.length)] : undefined,
        });
    }
    setGameObjects(objects);
  }, [theme.obstacleTypes]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    e.preventDefault();
    if (e.key === 'ArrowUp') {
      setCarLane((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'ArrowDown') {
      setCarLane((prev) => Math.min(LANES.length - 1, prev + 1));
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  const gameLoop = useCallback(() => {
    scrollPositionRef.current += speedRef.current;
    speedRef.current = Math.min(15, speedRef.current + 0.005);
    
    const carY = LANES[carLane];
    const carLeft = 50;
    const carRight = carLeft + CAR_WIDTH;
    const carTop = (gameContainerRef.current?.clientHeight || 0) * (carY / 100);
    const carBottom = carTop + CAR_HEIGHT;

    // Collision detection
    setGameObjects(prev => {
        const newObjects = [...prev];
        for (let i = 0; i < newObjects.length; i++) {
            const obj = newObjects[i];
            const objScreenX = obj.x - scrollPositionRef.current;
            if (objScreenX < -100) continue; // Skip objects far behind
            if (objScreenX > (gameContainerRef.current?.clientWidth || 800)) continue; // Skip objects far ahead

            if (obj.y === carLane) {
                if (objScreenX > carLeft && objScreenX < carRight) {
                    if (obj.type === 'collectible') {
                        setScore(s => s + 10);
                        newObjects.splice(i, 1);
                        i--;
                    } else if (obj.type === 'obstacle' && !isHit) {
                        speedRef.current = Math.max(3, speedRef.current * 0.5);
                        setIsHit(true);
                        setTimeout(() => setIsHit(false), 500);
                    }
                }
            }
        }
        return newObjects;
    });

    const currentProgress = (scrollPositionRef.current / (TRACK_LENGTH + 2000)) * 100;
    setProgress(currentProgress);

    if (currentProgress >= 100) {
      onGameOver(score);
      return;
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [carLane, isHit, onGameOver, score]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameLoop]);

  const carYPosition = LANES[carLane];

  return (
    <div ref={gameContainerRef} className="w-full h-full overflow-hidden relative" style={{ perspective: '500px' }}>
      {/* Sky is inherited from App */}
      
      {/* Ground */}
      <div className={`absolute bottom-0 w-full h-1/2 ${theme.groundColor}`} />
      
      {/* Road */}
      <div className={`absolute w-full h-1/2 bottom-0 ${theme.roadColor}`} style={{ transform: 'rotateX(30deg) translateY(100px)' }}>
          {/* Road Lines */}
          {[0.25, 0.5, 0.75].map(pos => (
              <div key={pos} className="absolute w-full h-2 bg-yellow-400 opacity-50" style={{top: `${pos * 100}%`}}></div>
          ))}
      </div>
      
      {/* Game Objects */}
      <div className="absolute inset-0">
          {gameObjects.map(obj => {
              const objScreenX = obj.x - scrollPositionRef.current;
              return (
                  <div key={obj.id} className="absolute transition-all duration-100" style={{
                      left: `${objScreenX}px`,
                      top: `${LANES[obj.y]}%`,
                      transform: 'translateY(-50%)'
                  }}>
                      {obj.type === 'collectible' && <StarIcon className="w-8 h-8 text-yellow-400 animate-pulse" />}
                      {obj.type === 'obstacle' && obj.obstacleType !== undefined && <ObstacleIcon type={obj.obstacleType} className="w-12 h-12" />}
                  </div>
              )
          })}
      </div>

      {/* Car */}
      <div className="absolute transition-all duration-200" style={{ left: '50px', top: `${carYPosition}%`, transform: 'translateY(-50%)' }}>
        <CarIcon className={`w-24 h-12 transition-transform duration-300 ${isHit ? 'animate-spin' : ''}`} />
      </div>

      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 text-white">
        <div className="flex justify-between items-center bg-black bg-opacity-40 p-3 rounded-lg">
          <div className="text-2xl font-bold">Score: {score}</div>
          <div className="w-1/2">
            <div className="w-full bg-gray-600 rounded-full h-4">
              <div className="bg-green-500 h-4 rounded-full" style={{ width: `${progress}%` }} />
            </div>
            <div className="text-center mt-1">PROGRESS</div>
          </div>
          <div className="text-sm">Use ARROW UP/DOWN to move</div>
        </div>
      </div>
    </div>
  );
};

export default GameScreen;
