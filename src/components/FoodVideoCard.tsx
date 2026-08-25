import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import { IMAGES } from '../data/images';
import { motion } from 'motion/react';

export const FoodVideoCard: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleFirstInteraction = () => {
      if (videoElement && videoElement.muted) {
        videoElement.muted = false;
        setIsMuted(false);
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('touchstart', handleFirstInteraction);

    // Attempt autoplay
    videoElement.play().catch(() => {
      setIsPlaying(false);
    });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
  }, []);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const newMutedState = !videoRef.current.muted;
    videoRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/16] rounded-[18px] overflow-hidden shadow-2xl shadow-orange-900/20 bg-neutral-900 border-4 border-white group"
    >
      {!hasError ? (
        <video
          ref={videoRef}
          src={RESTAURANT_INFO.heroVideoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full relative">
          <img
            src={IMAGES.heroMain}
            alt="Bangla Bhoj Special Dish"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

      {/* Floating badge top-left */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#EA580C] shadow-md flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#EA580C] animate-ping" />
        <span>Live Culinary View</span>
      </div>

      {/* Dish caption bottom-left */}
      <div className="absolute bottom-4 left-4 right-16 text-white pointer-events-none">
        <span className="text-xs uppercase tracking-wider text-orange-300 font-semibold">Chef's Special</span>
        <h4 className="text-lg font-bold leading-tight">Shorshe Ilish & Thali</h4>
      </div>

      {/* Sound Toggle Button bottom-right */}
      <button
        onClick={toggleSound}
        aria-label={isMuted ? "Unmute video" : "Mute video"}
        className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center justify-center hover:bg-black/80 hover:scale-105 transition-all shadow-lg z-10"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-orange-400" />
        ) : (
          <Volume2 className="w-5 h-5 text-green-400" />
        )}
      </button>
    </motion.div>
  );
};
