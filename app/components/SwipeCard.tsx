'use client';

import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { Movie, Sentiment } from '../data/movies';
import { speak } from '../utils/tts';

interface SwipeCardProps {
  movie: Movie;
  onSwipe: (sentiment: Sentiment) => void;
  isTop: boolean;
}

export interface SwipeCardHandle {
  swipe: (sentiment: Sentiment) => void;
}

const SwipeCard = forwardRef<SwipeCardHandle, SwipeCardProps>(({ movie, onSwipe, isTop }, ref) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  // TTS Announcement
  useEffect(() => {
    if (isTop) {
      speak(`${movie.title}. Genre ${movie.genre.join(', ')}.`);
    }
  }, [isTop, movie.title, movie.genre]);
  const [isDragging, setIsDragging] = useState(false);
  const [exitAnimation, setExitAnimation] = useState<string | null>(null); // 'throw-left', 'throw-right', 'throw-up'
  const cardRef = useRef<HTMLDivElement>(null);
  const hasSwiped = useRef(false);

  // Constants
  const SWIPE_THRESHOLD = 120;
  const ROTATION_FACTOR = 0.05;

  useImperativeHandle(ref, () => ({
    swipe: (sentiment: Sentiment) => {
      if (hasSwiped.current) return;
      hasSwiped.current = true;
      if (sentiment === 'LOVE') {
        setExitAnimation('throw-up');
        setPosition((prev) => ({ x: prev.x, y: prev.y - 1000 }));
      } else if (sentiment === 'YES') {
        setExitAnimation('throw-right');
        setPosition((prev) => ({ x: prev.x + 1000, y: prev.y }));
      } else if (sentiment === 'NO') {
        setExitAnimation('throw-left');
        setPosition((prev) => ({ x: prev.x - 1000, y: prev.y }));
      }
      setTimeout(() => onSwipe(sentiment), 300);
    }
  }));

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isTop || exitAnimation || hasSwiped.current) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !isTop || exitAnimation || hasSwiped.current) return;
    setPosition((prev) => ({
      x: prev.x + e.movementX,
      y: prev.y + e.movementY,
    }));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !isTop || exitAnimation || hasSwiped.current) return;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    setIsDragging(false);

    if (position.y < -SWIPE_THRESHOLD) {
      hasSwiped.current = true;
      // Swipe Up -> Love
      setExitAnimation('throw-up');
      setPosition((prev) => ({ x: prev.x, y: prev.y - 1000 }));
      setTimeout(() => onSwipe('LOVE'), 300);
    } else if (position.x > SWIPE_THRESHOLD) {
      hasSwiped.current = true;
      // Swipe Right -> Yes
      setExitAnimation('throw-right');
      setPosition((prev) => ({ x: prev.x + 1000, y: prev.y }));
      setTimeout(() => onSwipe('YES'), 300);
    } else if (position.x < -SWIPE_THRESHOLD) {
      hasSwiped.current = true;
      // Swipe Left -> No
      setExitAnimation('throw-left');
      setPosition((prev) => ({ x: prev.x - 1000, y: prev.y }));
      setTimeout(() => onSwipe('NO'), 300);
    } else {
      // Snap back
      setPosition({ x: 0, y: 0 });
    }
  };

  const rotation = position.x * ROTATION_FACTOR;

  // Visual cues based on position
  let overlayColor = 'transparent';
  let overlayOpacity = 0;
  if (isDragging) {
    if (position.y < -50) {
      overlayColor = 'rgb(212, 175, 55)'; // Love (Gold)
      overlayOpacity = Math.min(Math.abs(position.y) / SWIPE_THRESHOLD, 0.4);
    } else if (position.x > 50) {
      overlayColor = 'rgb(255, 255, 255)'; // Yes (White)
      overlayOpacity = Math.min(Math.abs(position.x) / SWIPE_THRESHOLD, 0.15);
    } else if (position.x < -50) {
      overlayColor = 'rgb(139, 0, 0)'; // No (Rich Red)
      overlayOpacity = Math.min(Math.abs(position.x) / SWIPE_THRESHOLD, 0.4);
    }
  }

  // Determine transition class
  const transitionClass = isDragging ? '' : exitAnimation ? 'card-throw' : 'card-snap-back';

  return (
    <div
      ref={cardRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) rotate(${rotation}deg)`,
        touchAction: 'none',
        zIndex: isTop ? 10 : 0,
        boxShadow: isTop ? '0 30px 60px -12px rgba(0, 0, 0, 0.8)' : 'none',
        backgroundImage: movie.posterUrl ? `url(${movie.posterUrl})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
      className={`absolute inset-0 w-full h-full rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing border border-gold/20 ${transitionClass} ${movie.posterUrl ? '' : `bg-gradient-to-br ${movie.posterColor}`} select-none`}
    >
      {/* Overlay for feedback */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-100 z-20 mix-blend-screen"
        style={{ backgroundColor: overlayColor, opacity: overlayOpacity }}
      />
      
      {/* Content Gradient Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-[#0B0B0B] via-[#121212]/90 to-transparent pointer-events-none">
        <h2 className="text-4xl font-serif font-black text-foreground-strong mb-2 leading-tight drop-shadow-lg">{movie.title}</h2>
        <div className="flex items-center gap-3 text-xs tracking-widest text-gold font-semibold uppercase mb-4">
          <span className="bg-surface/60 border border-gold/30 px-3 py-1 rounded-sm backdrop-blur-md">{movie.year}</span>
          <span className="bg-surface/60 border border-gold/30 px-3 py-1 rounded-sm backdrop-blur-md">{movie.runtime}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {movie.genre.map((g) => (
            <span key={g} className="text-[10px] uppercase tracking-widest font-bold text-foreground">
              {g}
            </span>
          ))}
        </div>
        <p className="text-sm text-foreground/80 font-light line-clamp-3 leading-relaxed">{movie.synopsis}</p>
      </div>

      {/* Visual Sentiment Indicators when dragging */}
      {isDragging && position.y < -SWIPE_THRESHOLD * 0.8 && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-4xl font-serif font-black text-gold uppercase tracking-widest drop-shadow-[0_0_20px_rgba(212,175,55,0.8)] pointer-events-none">LOVE</div>
      )}
      {isDragging && position.x > SWIPE_THRESHOLD * 0.8 && (
        <div className="absolute top-1/2 left-8 -translate-y-1/2 -rotate-12 text-4xl font-serif font-black text-foreground-strong uppercase tracking-widest drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] border-2 border-foreground-strong rounded-sm px-4 py-2 pointer-events-none">YES</div>
      )}
      {isDragging && position.x < -SWIPE_THRESHOLD * 0.8 && (
        <div className="absolute top-1/2 right-8 -translate-y-1/2 rotate-12 text-4xl font-serif font-black text-red uppercase tracking-widest drop-shadow-[0_0_20px_rgba(139,0,0,0.8)] border-2 border-red rounded-sm px-4 py-2 pointer-events-none">NO</div>
      )}
    </div>
  );
});

export default SwipeCard;
