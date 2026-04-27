/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { type Position, type Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 100;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food spawned on snake
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setFood({ x: 5, y: 5 });
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          if (gameOver) resetGame();
          else setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      const head = { ...snake[0] };
      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // Check self collision
      if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return;
      }

      const newSnake = [head, ...snake];

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [snake, direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#ff00ff' : 'rgba(255, 0, 255, 0.5)';
      ctx.shadowBlur = isHead ? 20 : 5;
      ctx.shadowColor = '#ff00ff';
      
      ctx.beginPath();
      ctx.roundRect(segment.x * size + 2, segment.y * size + 2, size - 4, size - 4, 2);
      ctx.fill();
    });

    // Draw food
    ctx.fillStyle = '#00f2ff';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#00f2ff';
    ctx.beginPath();
    ctx.arc(food.x * size + size / 2, food.y * size + size / 2, size / 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-[440px]" id="snake-game-container">
      <div className="w-full glass p-6 rounded-2xl border-white/10 relative overflow-hidden flex flex-col gap-4">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-pink to-transparent opacity-30" />
        
        <div className="flex justify-between items-end">
          <div className="flex flex-col">
            <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">Session Score</span>
            <div className="flex gap-1">
              {String(score).padStart(4, '0').split('').map((num, i) => (
                <div key={i} className="w-10 h-14 glass border-neon-pink/20 flex items-center justify-center rounded-lg">
                  <span className="text-3xl font-display neon-text-magenta">{num}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-500">Core Signal</span>
            <div className="flex items-center gap-2 px-3 py-1 bg-black/40 border border-white/5 rounded-full">
              <span className={`text-[9px] font-mono uppercase tracking-[0.2em] ${gameOver ? 'text-red-500' : isPaused ? 'text-yellow-500' : 'text-neon-cyan'}`}>
                {gameOver ? 'Terminated' : isPaused ? 'Pending' : 'Stable'}
              </span>
              <div className={`w-1.5 h-1.5 rounded-full ${gameOver ? 'bg-red-500 shadow-[0_0_8px_red]' : isPaused ? 'bg-yellow-500' : 'bg-neon-blue shadow-[0_0_8px_#00f2ff]'}`} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-tr from-neon-purple/10 via-neon-blue/10 to-neon-purple/10 rounded-2xl blur-xl opacity-50" />
        <div className="relative glass p-1.5 rounded-2xl border-white/10">
          <canvas 
            ref={canvasRef}
            width={400}
            height={400}
            className="relative bg-[#050505] rounded-xl cursor-none"
          />
        </div>

        {(gameOver || isPaused) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-md rounded-2xl z-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-10 glass rounded-3xl border-neon-pink/30 shadow-[0_0_60px_rgba(255,0,255,0.1)]"
            >
              <h2 className="text-3xl font-display mb-2 tracking-tighter italic uppercase text-white">
                {gameOver ? 'Link Severed' : 'System Hold'}
              </h2>
              <div className="h-px w-12 bg-neon-pink/50 mx-auto mb-6" />
              <button 
                onClick={resetGame}
                className="group relative px-10 py-3.5 bg-[#00f2ff] text-black font-display text-[10px] uppercase tracking-[0.4em] overflow-hidden transition-all active:scale-95"
              >
                <span className="relative z-10 font-bold uppercase transition-transform group-hover:scale-105">
                  {gameOver ? 'Re-Initialize' : 'Resume Link'}
                </span>
              </button>
            </motion.div>
          </div>
        )}
      </div>

      <div className="flex justify-between w-full font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 px-2 opacity-50">
        <span>X-LOC: {snake[0].x}</span>
        <span>Y-LOC: {snake[0].y}</span>
        <span>SYS_HZ: 11.2</span>
      </div>
    </div>
  );
}
