import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "AI Synthwave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/200/200"
  },
  {
    id: 2,
    title: "Digital Horizon",
    artist: "NeuralNet",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/200/200"
  },
  {
    id: 3,
    title: "Quantum Groove",
    artist: "AlgoRhythm",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/200/200"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="w-full max-w-md p-6 bg-black border-4 border-magenta-500 shadow-[-8px_8px_0px_#00ffff] flex flex-col gap-6 relative z-20">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="border-b-2 border-cyan-500 pb-2 mb-2">
        <h2 className="font-pixel text-cyan-400 text-sm">AUDIO_STREAM</h2>
      </div>
      
      {/* Track Info */}
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 border-2 border-cyan-500 flex-shrink-0 bg-black">
          <img 
            src={currentTrack.cover} 
            alt="Cover" 
            className={`w-full h-full object-cover filter grayscale contrast-150 ${isPlaying ? 'animate-pulse' : ''}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-magenta-500/20 mix-blend-overlay pointer-events-none" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-cyan-400 font-pixel text-xs truncate mb-2">
            {currentTrack.title.toUpperCase()}
          </h3>
          <p className="text-magenta-500 text-lg truncate font-terminal">
            SRC: {currentTrack.artist.toUpperCase()}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="group cursor-pointer border-2 border-magenta-500 h-6 relative bg-black" onClick={handleProgressClick}>
        <div 
          className="absolute top-0 left-0 h-full bg-cyan-500"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-terminal text-black mix-blend-difference text-sm">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2 text-cyan-400">
          <button onClick={() => setIsMuted(!isMuted)} className="hover:text-magenta-500 hover:scale-110 transition-none">
            {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setIsMuted(false);
            }}
            className="w-24 appearance-none bg-magenta-500 h-1 outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-cyan-400"
          />
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={prevTrack}
            className="p-2 text-magenta-500 hover:bg-magenta-500 hover:text-black border-2 border-transparent hover:border-magenta-500 transition-none"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          
          <button 
            onClick={togglePlayPause}
            className="p-3 bg-black text-cyan-400 border-2 border-cyan-400 hover:bg-cyan-400 hover:text-black transition-none"
          >
            {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="p-2 text-magenta-500 hover:bg-magenta-500 hover:text-black border-2 border-transparent hover:border-magenta-500 transition-none"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
