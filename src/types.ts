/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  coverUrl: string;
  duration: string;
}

export interface Position {
  x: number;
  y: number;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Drift',
    artist: 'SynthWave AI',
    coverUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop',
    duration: '3:42',
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Techno Core',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b25272a8?w=400&h=400&fit=crop',
    duration: '4:15',
  },
  {
    id: '3',
    title: 'Retro Sky',
    artist: 'Dreamscape',
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&h=400&fit=crop',
    duration: '2:58',
  },
];
