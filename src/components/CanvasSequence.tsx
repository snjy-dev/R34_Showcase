import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { audioManager } from '../utils/AudioManager';

gsap.registerPlugin(ScrollTrigger);

interface CanvasSequenceProps {
  onLoadProgress: (progress: number) => void;
  frameCount: number;
}

export default function CanvasSequence({ onLoadProgress, frameCount }: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameIndex = useRef({ current: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Audio state tracking
  const audioState = useRef({
    hasStarted: false,
    hasFaded: false,
    hasRestored: false,
    isSilenced: false,
    fadeTimer: null as any,
    restoreTimer: null as any
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const loadImages = async () => {
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        // padStart ensures ezgif-frame-001.jpg, ezgif-frame-020.jpg etc.
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${paddedIndex}.jpg`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            loadedImages.push(img);
            onLoadProgress(Math.floor((loadedCount / frameCount) * 100));
            resolve(null);
          };
          img.onerror = () => {
            console.error(`Failed to load frame-${paddedIndex}.jpg`);
            loadedCount++;
            onLoadProgress(Math.floor((loadedCount / frameCount) * 100));
            resolve(null);
          };
        });
      }
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
  }, [frameCount, onLoadProgress]);

  // Setup Canvas and GSAP Scrub
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img) return;

      const parent = canvas.parentElement;
      const canvasWidth = parent?.clientWidth || window.innerWidth;
      const canvasHeight = parent?.clientHeight || window.innerHeight;

      // Object fit: cover logic
      const imgRatio = img.width / img.height;
      const canvasRatio = canvasWidth / canvasHeight;
      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imgRatio > canvasRatio) {
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imgRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      // Clear the canvas using internal scaled dimensions (dpr has scaled the coordinate system)
      // Actually we should clear the logical width/height before scale applies, but since scale is persistent, 
      // clearing canvasWidth / canvasHeight works perfectly.
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Handle High-DPI Scaling
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      
      // Canvas Dimension Safeguard
      const width = parent?.clientWidth || window.innerWidth;
      const height = parent?.clientHeight || window.innerHeight;
      
      const dpr = window.devicePixelRatio || 1;
      
      // Set internal resolution scaled for High-DPI
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      
      // Canvas Display Force: Explicitly force the element CSS rules
      canvas.style.width = '100%';
      canvas.style.height = '100vh';
      
      // Reset transform before scaling to avoid compounding
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      
      renderFrame(frameIndex.current.current);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    // Initial Frame Render: Render frame 0 immediately once loaded to prevent black screen
    renderFrame(0);

    // GSAP ScrollTrigger for the sequence
    const trigger = ScrollTrigger.create({
      trigger: '#main-scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2.5, // Heavy cinematic inertia synced with App.tsx
      onUpdate: (self) => {
        // Map scroll progress (0-1) to frame index
        const progress = self.progress;
        const targetFrame = Math.min(
          images.length - 1,
          Math.max(0, Math.floor(progress * images.length))
        );
        
        // Use GSAP to tween the frame index value for smooth scrubbing
        gsap.to(frameIndex.current, {
          current: targetFrame,
          duration: 0.3, // Smoother micro-tweening between heavy scrub steps
          overwrite: true,
          onUpdate: () => {
            const frame = Math.round(frameIndex.current.current);
            renderFrame(frame);

            // PERFECT FRAME-ACCURATE AUDIO SYNCHRONIZATION
            
            // 1. Trigger exactly at Frame 125
            if (frame >= 125 && !audioState.current.hasStarted && !audioState.current.isSilenced) {
              audioState.current.hasStarted = true;
              audioManager.play('engine-rev', false, 0.8);
              audioManager.fade('bgm', 0.1, 1500);

              // Hard 9-second safety limit timers (in case visitor stops scrolling)
              audioState.current.fadeTimer = setTimeout(() => {
                if (!audioState.current.hasFaded && !audioState.current.isSilenced) {
                  audioState.current.hasFaded = true;
                  audioManager.fade('engine-rev', 0, 500);
                }
              }, 8500);

              audioState.current.restoreTimer = setTimeout(() => {
                if (!audioState.current.hasRestored && !audioState.current.isSilenced) {
                  audioState.current.hasRestored = true;
                  audioManager.fade('bgm', 0.25, 2000);
                }
              }, 9000);
            }

            // 2. Fast scroll fade out (shortly before 220)
            if (frame >= 210 && !audioState.current.hasFaded && audioState.current.hasStarted && !audioState.current.isSilenced) {
              audioState.current.hasFaded = true;
              audioManager.fade('engine-rev', 0, 500);
            }

            // 3. Complete stop and BGM restore by Frame 220
            if (frame >= 220 && !audioState.current.hasRestored && audioState.current.hasStarted && !audioState.current.isSilenced) {
              audioState.current.hasRestored = true;
              audioManager.fade('engine-rev', 0, 100);
              audioManager.fade('bgm', 0.25, 2000);
            }

            // 4. Backward scroll safety before Frame 125
            if (frame < 125 && audioState.current.hasStarted && !audioState.current.isSilenced) {
              audioState.current.isSilenced = true;
              clearTimeout(audioState.current.fadeTimer);
              clearTimeout(audioState.current.restoreTimer);
              audioManager.fade('engine-rev', 0, 500);
              audioManager.fade('bgm', 0.25, 2000);
            }
          }
        });
      }
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      trigger.kill();
    };
  }, [isLoaded, images]);

  return (
    <canvas
      ref={canvasRef}
      className="camera-breathe"
      style={{ 
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        objectFit: 'cover',
        zIndex: 0 
      }}
    />
  );
}
