import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4 relative overflow-hidden font-terminal screen-tear">
      <div className="static-noise" />
      <div className="scanlines" />
      
      <header className="absolute top-6 left-6 z-50 pointer-events-none">
        <h1 className="font-pixel text-xl md:text-2xl text-cyan-400 glitch-text" data-text="SYS.OP.TERMINAL_v9.4">SYS.OP.TERMINAL_v9.4</h1>
        <p className="text-magenta-500 text-lg md:text-xl mt-2 animate-pulse">STATUS: ASSIMILATING_DATA...</p>
      </header>

      <div className="z-10 w-full max-w-6xl flex flex-col lg:flex-row items-stretch justify-center gap-12 mt-20">
        
        {/* Left/Top: Music Player */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <MusicPlayer />
        </div>

        {/* Right/Bottom: Snake Game */}
        <div className="flex-1 flex justify-center lg:justify-start w-full">
          <SnakeGame />
        </div>

      </div>
    </div>
  );
}
