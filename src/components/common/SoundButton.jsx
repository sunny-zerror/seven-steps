'use client';
import React, { useState, useRef } from 'react';

const SoundButton = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleSound = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <audio ref={audioRef} src="/music/web.mp3" loop />
      <button
        onClick={toggleSound}
        className="fixed top-5 right-5 z-[100] flex items-center gap-2 text-white hover:opacity-50 transition"
        aria-label="Toggle Sound"
      >
        <div className="w-6 h-2  relative overflow-hidden flex items-center justify-center">
          {/* SVG Wave */}
          <svg
            width="48"
            height="12"
            viewBox="0 -6 48 12"
            className="absolute left-0 top-1/2 -translate-y-1/2 overflow-visible"
          >
            <g
              className="transition-transform duration-500 ease-in-out"
            >
              <path
                d="M 0 0 Q 6 -6 12 0 T 24 0 T 36 0 T 48 0"
                fill="#ffffff"
                stroke="currentColor"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                className={isPlaying ? "animate-wave-scroll" : ""}
              />
            </g>
          </svg>
        </div>
        <span className="text-sm uppercase">
          Sound
        </span>
      </button>
    </>
  );
};

export default SoundButton;
