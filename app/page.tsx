"use client";

import { useRef, useEffect, useState } from "react";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  
  const [containerHeight, setContainerHeight] = useState(10000);
  
  const frameCount = 192; // Total extracted frames
  const speed = 40; // Pixels to scroll per frame

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    // Set canvas to match the video dimensions
    canvas.width = 1920;
    canvas.height = 1080;

    setContainerHeight(frameCount * speed);

    const images: HTMLImageElement[] = [];

    // Preload all frames into memory
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(4, "0");
      img.src = `/frames/${frameNum}.jpg`;
      
      img.onload = () => {
        // As soon as the first frame loads, draw it
        if (i === 1) {
          context.drawImage(img, 0, 0, canvas.width, canvas.height);
        }
      };
      images.push(img);
    }

    let currentFrame = 1;
    let targetFrame = 1;
    let lastDrawnFrame = -1;
    let animationFrameId: number;

    const smoothScrub = () => {
      // Smooth out the target frame calculation
      currentFrame += (targetFrame - currentFrame) * 0.1;
      
      const frameIndex = Math.round(currentFrame) - 1;

      // Only draw if we're on a new frame and the image has finished downloading
      if (frameIndex !== lastDrawnFrame && images[frameIndex] && images[frameIndex].complete) {
        context.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
        lastDrawnFrame = frameIndex;
      }

      // --- UI Animation Logic ---
      // We calculate progress based on the smoothed currentFrame for buttery text animations
      const progress = (currentFrame - 1) / (frameCount - 1);

      if (section1Ref.current) {
        const active = progress < 0.25;
        section1Ref.current.style.opacity = active ? "1" : "0";
        section1Ref.current.style.transform = `translateY(${active ? '0px' : '-40px'})`;
        section1Ref.current.style.pointerEvents = active ? "auto" : "none";
      }
      
      if (section2Ref.current) {
        const active = progress > 0.35 && progress < 0.75;
        section2Ref.current.style.opacity = active ? "1" : "0";
        section2Ref.current.style.transform = `translateY(${active ? '0px' : '40px'})`;
        section2Ref.current.style.pointerEvents = active ? "auto" : "none";
      }

      if (section3Ref.current) {
        const active = progress > 0.85;
        section3Ref.current.style.opacity = active ? "1" : "0";
        section3Ref.current.style.transform = `translateY(${active ? '0px' : '40px'})`;
        section3Ref.current.style.pointerEvents = active ? "auto" : "none";
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.height = `${progress * 100}%`;
      }

      animationFrameId = requestAnimationFrame(smoothScrub);
    };

    const onScroll = () => {
      // Calculate total scrollable distance
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      
      // If no scrolling is possible, stay on first frame
      if (maxScroll === 0) {
        targetFrame = 1;
        return;
      }
      
      // Calculate how far we've scrolled as a percentage (0 to 1)
      const scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      
      // Map percentage to the exact frame
      const rawFrame = Math.round(scrollProgress * (frameCount - 1)) + 1;
      targetFrame = Math.min(Math.max(rawFrame, 1), frameCount);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    
    // Start the render loop
    animationFrameId = requestAnimationFrame(smoothScrub);

    // Trigger initial calculation
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [speed, frameCount]);

  return (
    <main className="bg-black text-white selection:bg-red-600 selection:text-white">
      {/* Scroll container that dictates the total scroll height */}
      <div style={{ height: `${containerHeight}px` }} />
      
      {/* Canvas element fixed to the viewport */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
        {/* Subtle overlay to guarantee minimum text legibility without ruining the video */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* --- UI OVERLAY --- */}
      <div className="fixed inset-0 z-10 flex flex-col justify-between pointer-events-none">
        
        {/* Header / Navbar */}
        <header className="w-full flex items-center justify-between p-6 md:px-12 md:py-8 pointer-events-auto">
          {/* Using mix-blend-difference makes text white on black, cyan on red, and black on white */}
          <div className="font-black text-4xl tracking-tighter mix-blend-difference text-white">VOLD.</div>
          <nav className="hidden md:flex gap-8 font-semibold tracking-wide uppercase text-sm mix-blend-difference text-white">
            <a href="#" className="hover:text-red-500 transition-colors">Products</a>
            <a href="#" className="hover:text-red-500 transition-colors">Story</a>
            <a href="#" className="hover:text-red-500 transition-colors">Shark Tank</a>
          </nav>
          <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-black transition-all duration-300 text-white px-6 py-3 md:px-8 md:py-3 rounded-full font-bold uppercase tracking-wider text-sm pointer-events-auto shadow-lg">
            Buy Now
          </button>
        </header>

        {/* Dynamic Content Placed Around Video Elements */}
        <div className="flex-1 relative w-full h-full pointer-events-none">
          
          {/* Section 1: Intro (Black Can is on the right, so text goes LEFT) */}
          <div 
            ref={section1Ref}
            className="absolute left-8 md:left-24 top-1/2 -translate-y-1/2 flex flex-col items-start transition-all duration-700 ease-out"
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] text-left">
              Unleash the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 drop-shadow-none">Energy</span>
            </h1>
            <p className="text-lg md:text-xl font-semibold text-white/95 max-w-lg drop-shadow-xl backdrop-blur-md bg-black/30 py-3 px-8 rounded-full border border-white/10 mb-8">
              Zero Sugar. Natural Caffeine. 100% Power.
            </p>
            <a href="/order" className="bg-white text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest text-lg transition-transform hover:scale-105 pointer-events-auto shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              Order Now
            </a>
          </div>

          {/* Section 2: Middle (Red cans splashing in center, so text goes BOTTOM) */}
          <div 
            ref={section2Ref}
            className="absolute left-1/2 bottom-24 -translate-x-1/2 flex flex-col items-center transition-all duration-700 ease-out opacity-0 translate-y-[40px] w-full px-4"
          >
            <div className="backdrop-blur-md bg-black/40 p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white text-center">
                As Seen On <span className="text-red-500">Shark Tank India</span>
              </h2>
              <a href="/distributor" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm transition-transform hover:scale-105 pointer-events-auto shadow-[0_0_30px_rgba(220,38,38,0.5)] border border-red-400">
                Become a Distributor
              </a>
            </div>
          </div>
          
          {/* Section 3: End (Blue can center-right, icons right, so text goes LEFT) */}
          <div 
            ref={section3Ref}
            className="absolute left-8 md:left-24 top-1/2 -translate-y-1/2 flex flex-col items-start transition-all duration-700 ease-out opacity-0 translate-y-[40px]"
          >
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6 text-white drop-shadow-[0_0_30px_rgba(0,0,0,0.9)] text-left">
              Ready to <br/>Dominate?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
              <a href="/bulk" className="bg-white text-black hover:bg-gray-200 px-10 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.4)] text-center">
                Bulk Orders
              </a>
              <a href="/distributor" className="bg-black/50 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 px-10 py-5 rounded-full font-black uppercase tracking-widest text-lg transition-all hover:scale-105 text-center">
                Partner With Us
              </a>
            </div>
          </div>
        </div>

        {/* Footer / Scroll Indicator */}
        <div className="w-full pb-10 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-4 drop-shadow-md">
            Scroll to explore
          </div>
          <div className="w-[3px] h-20 bg-white/20 relative overflow-hidden rounded-full shadow-lg">
            <div 
              ref={progressBarRef}
              className="absolute top-0 left-0 w-full bg-white transition-none"
              style={{ height: '0%' }}
            />
          </div>
        </div>

      </div>
    </main>
  );
}