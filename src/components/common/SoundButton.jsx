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
        className="sound_btn opacity-0 group w-fit fixed left-4 md:left-8 lg:left-16 top-5 z-[100] flex items-center gap-1 cursor-pointer text-[#ffffff]"
        aria-label="Toggle Sound"
      >
        <div className="absolute h-px bg-white bottom-0 w-full origin-right scale-x-0 group-hover:scale-x-100 group-hover:origin-left transition-transform duration-300 ease-out"></div>
        <div className="w-5 h-5  relative overflow-hidden flex items-center justify-center">
          {/* SVG Wave */}
          <svg
            width="48"
            height="10"
            viewBox="0 -3 48 10"
            className="absolute left-0 overflow-visible"
          >
            <g
              className="transition-transform duration-500 ease-in-out"
            >
              <path
                d="M 0 0 Q 6 -6 12 0 T 24 0 T 36 0 T 48 0"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                className={isPlaying ? "animate-wave-scroll" : ""}
              />
            </g>
          </svg>
        </div>
        <span className="uppercase">
          Sound
        </span>
      </button>
    </>
  );
};

export default SoundButton;
