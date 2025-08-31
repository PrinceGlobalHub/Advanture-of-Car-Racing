
import type { LevelTheme } from './types';
import { ObstacleType } from './types';

export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

export const CAR_WIDTH = 80;
export const CAR_HEIGHT = 40;

export const TRACK_LENGTH = 5000; // a virtual length for the track
export const LANES = [55, 65, 75]; // Y-positions as percentages from top for lanes

export const LEVEL_THEMES: LevelTheme[] = [
  {
    name: "Desert Dunes",
    skyColor: "from-orange-300 to-yellow-200",
    groundColor: "bg-orange-200",
    roadColor: "bg-yellow-600",
    obstacleTypes: [ObstacleType.Cactus, ObstacleType.Rock],
    prompt: "You are delivering a secret cactus message across the Desert Dunes. Watch out for tricky rocks and other cacti!"
  },
  {
    name: "Jungle Jam",
    skyColor: "from-cyan-400 to-green-300",
    groundColor: "bg-green-600",
    roadColor: "bg-lime-700",
    obstacleTypes: [ObstacleType.Puddle, ObstacleType.Rock],
    prompt: "Your car is powered by bananas! Race through the Jungle Jam to find the legendary Golden Banana. Don't slip on puddles!"
  },
  {
    name: "Moon Race",
    skyColor: "from-indigo-900 to-gray-800",
    groundColor: "bg-gray-600",
    roadColor: "bg-gray-500",
    obstacleTypes: [ObstacleType.Crater, ObstacleType.Rock],
    prompt: "You are the first car on the moon! Collect space stars and dodge moon craters in this low-gravity race to the alien outpost."
  },
];
