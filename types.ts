
export enum GameState {
  StartScreen,
  LevelIntro,
  Playing,
  GameOver,
}

export interface LevelTheme {
  name: string;
  roadColor: string;
  groundColor: string;
  skyColor: string;
  obstacleTypes: ObstacleType[];
  prompt: string;
}

export enum ObstacleType {
  Rock,
  Puddle,
  Cactus,
  Crater,
}

export interface GameObject {
  id: number;
  x: number; // percentage of track length
  y: number; // vertical lane (0, 1, 2)
  type: 'obstacle' | 'collectible';
  obstacleType?: ObstacleType;
}
