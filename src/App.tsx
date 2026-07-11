import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CanvasSequence from './components/CanvasSequence';
import Navigation from './components/Navigation';
import AmbientParticles from './components/AmbientParticles';
import EngineeringAnnotation from './components/EngineeringAnnotation';
import Cursor from './components/Cursor';
import { audioManager } from './utils/AudioManager';
import Lenis from 'lenis';

const ChapterMarker = ({ num, title }: { num: string, title: string }) => (
  <div className={`chapter-marker marker-${num} breathe-subtle-1`} style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10, pointerEvents: 'none', opacity: 0 }}>
    <div className="blueprint-label">{num}</div>
    <div className="scroll-text" style={{ letterSpacing: '8px', fontSize: '0.65rem' }}>{title}</div>
  </div>
);

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const audioPlayed = useRef(new Set<string>());

  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animationFrameId: number;

    const handleScroll = () => {
      document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
      if (window.scrollY > 20 && scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = '0';
        scrollIndicatorRef.current.style.pointerEvents = 'none';
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize from -1 to 1
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const updateMouse = () => {
      // Premium smooth lerp interpolation
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      
      document.documentElement.style.setProperty('--mouse-norm-x', currentX.toString());
      document.documentElement.style.setProperty('--mouse-norm-y', currentY.toString());
      
      animationFrameId = requestAnimationFrame(updateMouse);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    updateMouse();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    if (loadProgress === 100) {
      setTimeout(() => setIsReady(true), 2500);
    }
  }, [loadProgress]);

  // Master ScrollTrigger for chapters
  useEffect(() => {
    if (!isReady) return;

    // Initialize premium cinematic smooth scrolling
    const lenis = new Lenis({
      duration: 1.0, // Tighter, controlled momentum (not floating)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.4, // A small physical scroll glides further
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#main-scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5, // Extremely responsive, relying purely on Lenis physics
      }
    });

    // SCENE 1 (Hero)
    tl.to('.scene-hero', { opacity: 0, duration: 6, ease: 'power2.inOut' }, 0);

    // CHAPTER 002
    tl.fromTo('.marker-002', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 8);
    tl.to('.marker-002', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 16);

    tl.to('.camera-breathe', { filter: 'blur(1.5px)', duration: 4, ease: 'power2.inOut' }, 20);
    
    tl.fromTo('.spec-1', { opacity: 0, scale: 0.98, filter: 'blur(4px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 4, ease: 'power2.out' }, 20);
    tl.to('.spec-1', { opacity: 0, scale: 1.02, filter: 'blur(4px)', duration: 4, ease: 'power2.in' }, 28);

    tl.fromTo('.spec-2', { opacity: 0, scale: 0.98, filter: 'blur(4px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 4, ease: 'power2.out' }, 31);
    tl.to('.spec-2', { opacity: 0, scale: 1.02, filter: 'blur(4px)', duration: 4, ease: 'power2.in' }, 39);

    tl.fromTo('.spec-3', { opacity: 0, scale: 0.98, filter: 'blur(4px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 4, ease: 'power2.out' }, 42);
    tl.to('.spec-3', { opacity: 0, scale: 1.02, filter: 'blur(4px)', duration: 4, ease: 'power2.in' }, 50);

    tl.fromTo('.spec-4', { opacity: 0, scale: 0.98, filter: 'blur(4px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 4, ease: 'power2.out' }, 53);
    tl.to('.spec-4', { opacity: 0, scale: 1.02, filter: 'blur(4px)', duration: 4, ease: 'power2.in' }, 61);

    tl.to('.camera-breathe', { filter: 'blur(0px)', duration: 4, ease: 'power2.inOut' }, 61);

    tl.fromTo('.marker-003', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 66);
    tl.to('.marker-003', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 74);

    const annotations = ['.anno-engine', '.anno-turbo', '.anno-trans', '.anno-front-diff', '.anno-rear-diff', '.anno-brake', '.anno-suspension', '.anno-chassis', '.anno-body'];
    annotations.forEach((anno, index) => {
      tl.fromTo(anno, 
        { opacity: 0, filter: 'blur(3px)', x: anno.includes('left') ? -30 : (anno.includes('right') ? 30 : 0) }, 
        { opacity: 1, filter: 'blur(0px)', x: 0, duration: 3, ease: 'power3.out' }, 
        80 + (index * 1.5)
      );
    });

    tl.to(annotations, { opacity: 0, filter: 'blur(3px)', duration: 4, ease: 'power2.inOut' }, 100);
    tl.fromTo('.marker-004', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 104);
    tl.to('.marker-004', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 112);

    tl.to(document.documentElement, { 
      '--env-brightness': 0.15, '--dust-opacity': 0.8, '--reflection-intensity': 1.5, '--text-contrast': 1.1,
      duration: 6, ease: 'power2.inOut' 
    }, 116);

    tl.fromTo('.engine-showcase-1', { opacity: 0, filter: 'blur(6px)', scale: 0.95 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 5, ease: 'power2.out' }, 120);
    tl.to('.engine-showcase-1', { opacity: 0, filter: 'blur(6px)', scale: 1.05, duration: 5, ease: 'power2.in' }, 130);

    tl.fromTo('.engine-showcase-2', { opacity: 0, filter: 'blur(6px)', scale: 0.95 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 5, ease: 'power2.out' }, 133);
    tl.to('.engine-showcase-2', { opacity: 0, filter: 'blur(6px)', scale: 1.05, duration: 5, ease: 'power2.in' }, 143);

    tl.fromTo('.engine-showcase-3', { opacity: 0, filter: 'blur(6px)', scale: 0.95 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 5, ease: 'power2.out' }, 146);
    tl.to('.engine-showcase-3', { opacity: 0, filter: 'blur(6px)', scale: 1.05, duration: 5, ease: 'power2.in' }, 156);

    tl.to(document.documentElement, { 
      '--env-brightness': 1, '--dust-opacity': 1, '--reflection-intensity': 1, '--text-contrast': 1,
      duration: 8, ease: 'power2.inOut',
      onStart: () => {
        if (!audioPlayed.current.has('fade-up')) {
          audioManager.fade('room-tone-loop', 0.35, 3000);
          audioPlayed.current.add('fade-up');
        }
      }
    }, 154);

    // CHAPTER 005
    tl.fromTo('.marker-005', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 162);
    tl.to('.marker-005', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 170);

    // SCENE 5 (Reassembly)
    tl.to('.camera-breathe', { filter: 'blur(1.5px)', duration: 5, ease: 'power2.inOut' }, 174);

    tl.fromTo('.word-precision', { opacity: 0, filter: 'blur(5px)', scale: 0.98 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 4, ease: 'power2.out' }, 174);
    tl.to('.word-precision', { opacity: 0, filter: 'blur(5px)', scale: 1.02, duration: 4, ease: 'power2.in' }, 181);

    tl.fromTo('.word-engineering', { opacity: 0, filter: 'blur(5px)', scale: 0.98 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 4, ease: 'power2.out' }, 184);
    tl.to('.word-engineering', { opacity: 0, filter: 'blur(5px)', scale: 1.02, duration: 4, ease: 'power2.in' }, 191);

    tl.fromTo('.word-heritage', { opacity: 0, filter: 'blur(5px)', scale: 0.98 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 4, ease: 'power2.out' }, 194);
    tl.to('.word-heritage', { opacity: 0, filter: 'blur(5px)', scale: 1.02, duration: 4, ease: 'power2.in' }, 201);

    tl.fromTo('.word-legend', { opacity: 0, filter: 'blur(5px)', scale: 0.98 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 4, ease: 'power2.out' }, 204);
    tl.to('.word-legend', { opacity: 0, filter: 'blur(5px)', scale: 1.02, duration: 4, ease: 'power2.in' }, 211);

    // SCENE 6 (Final Scene)
    tl.to('.camera-breathe', { filter: 'blur(0px)', duration: 8, ease: 'power2.inOut' }, 215);
    tl.to('nav', { opacity: 0, duration: 4, ease: 'power2.inOut' }, 218);
    tl.fromTo('.scene-final', { opacity: 0, y: 30, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 12, ease: 'power3.out' }, 220);
    tl.to('.scene-final', { opacity: 0, filter: 'blur(10px)', duration: 6, ease: 'power2.inOut' }, 238);

    // CHAPTER 006
    tl.fromTo('.marker-006', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 246);
    tl.to('.marker-006', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 254);

    // SCENE 7: Sequential Specifications
    const specsArray = [
      '.editorial-engine', '.editorial-powertrain', '.editorial-performance', 
      '.editorial-dimensions', '.editorial-chassis', '.editorial-production'
    ];
    let timeSpec = 258;
    specsArray.forEach((spec) => {
      tl.fromTo(spec, 
        { opacity: 0, filter: 'blur(10px)', scale: 0.98 }, 
        { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 4, ease: 'power2.out' }, 
        timeSpec
      );
      tl.to(spec, 
        { opacity: 0, filter: 'blur(10px)', scale: 1.02, duration: 4, ease: 'power2.in' }, 
        timeSpec + 8
      );
      timeSpec += 12;
    });

    // CHAPTER 007
    tl.fromTo('.marker-007', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 332);
    tl.to('.marker-007', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 340);

    // SCENE 8: The Legacy
    const legaciesArray = ['.editorial-legacy', '.editorial-legacy-2', '.editorial-legacy-3'];
    let timeLeg = 344;
    legaciesArray.forEach((leg) => {
      tl.fromTo(leg, 
        { opacity: 0, filter: 'blur(15px)', y: 20 }, 
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 5, ease: 'power2.out' }, 
        timeLeg
      );
      tl.to(leg, 
        { opacity: 0, filter: 'blur(15px)', y: -20, duration: 5, ease: 'power2.in' }, 
        timeLeg + 8
      );
      timeLeg += 12;
    });

    // CHAPTER 008
    tl.fromTo('.marker-008', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 382);
    tl.to('.marker-008', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 390);

    // SCENE 9: Milestones Timeline
    tl.fromTo('.editorial-timeline', { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 6, ease: 'power2.out' }, 394);
    tl.fromTo('.timeline-line', { scaleY: 0, transformOrigin: 'top center' }, { scaleY: 1, duration: 8, ease: 'power1.inOut' }, 396);
    const tlItems = ['.timeline-1', '.timeline-2', '.timeline-3', '.timeline-4', '.timeline-5'];
    tlItems.forEach((item, i) => {
      tl.fromTo(item, { opacity: 0, x: i % 2 === 0 ? -20 : 20 }, { opacity: 1, x: 0, duration: 4, ease: 'power2.out' }, 396 + (i * 2));
    });
    tl.to('.editorial-timeline', { opacity: 0, filter: 'blur(10px)', duration: 6, ease: 'power2.inOut' }, 420);

    // CHAPTER 009
    tl.fromTo('.marker-009', {opacity:0, filter:'blur(10px)', scale:0.98}, {opacity:1, filter:'blur(0px)', scale:1, duration:4, ease:'power2.out'}, 428);
    tl.to('.marker-009', {opacity:0, filter:'blur(10px)', scale:1.02, duration:4, ease:'power2.in'}, 436);

    // SCENE 10: Explore / Resources
    tl.fromTo('.editorial-explore', { opacity: 0, filter: 'blur(10px)' }, { opacity: 1, filter: 'blur(0px)', duration: 6, ease: 'power2.out' }, 440);
    tl.fromTo('.explore-link', 
      { opacity: 0, y: 10 }, 
      { opacity: 1, y: 0, duration: 4, stagger: 1, ease: 'power2.out' }, 
      442
    );
    tl.to('.editorial-explore', { opacity: 0, filter: 'blur(10px)', duration: 6, ease: 'power2.inOut' }, 460);

    // SCENE 11: The Cinematic Fade to Black (Total Darkness)
    tl.to(['.camera-breathe', '.environmental-lighting', '.volumetric-lighting-container', '.ambient-particles'], {
      opacity: 0,
      filter: 'blur(15px)',
      duration: 12,
      ease: 'power2.inOut',
      onStart: () => {
        if (!audioPlayed.current.has('final-fade')) {
          audioManager.fade('bgm', 0, 8000);
          audioPlayed.current.add('final-fade');
        }
      }
    }, 475);

    // Hold pure silence/black from 487 to 500

    // SCENE 12: Chapter 010 & The Legend
    tl.fromTo('.marker-010', 
      { opacity: 0, filter: 'blur(15px)', scale: 0.98 }, 
      { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 6, ease: 'power2.out' }, 
      500
    );
    tl.fromTo('.closing-text', 
      { opacity: 0, filter: 'blur(15px)', scale: 0.98 }, 
      { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 6, ease: 'power2.out' }, 
      502
    );

    // Fade to infinite black
    tl.to(['.marker-010', '.closing-text'], {
      opacity: 0, filter: 'blur(15px)', scale: 1.02, duration: 8, ease: 'power2.in'
    }, 520);

    return () => {
      lenis.destroy();
      tl.kill();
    };
  }, [isReady]);

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh', color: 'var(--color-text-primary)' }}>
      <Cursor />
      <div className="film-grain"></div>
      <div className="cinematic-vignette"></div>
      
      {/* Cinematic Loading Overlay */}
      <div 
        className={`loading-overlay ${isReady ? 'fade-out' : ''}`}
        style={{ transitionDuration: '2s', transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.3, 1)' }}
      >
        <div className="heading-editorial breathe-subtle-1" style={{ fontSize: '2rem', letterSpacing: '20px', marginBottom: '1.5rem', color: '#fff' }}>
          NISSAN
        </div>
        
        <div style={{ width: '280px', height: '1px', background: 'rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' }}>
          <div 
            style={{ 
              position: 'absolute', top: 0, left: 0, height: '100%', 
              background: 'rgba(255,255,255,0.9)', 
              width: `${loadProgress}%`,
              transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          ></div>
        </div>
        
        <div className="breathe-subtle-2" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '8px', marginTop: '1.5rem', color: 'rgba(255,255,255,0.6)' }}>
          SKYLINE GT-R R34
        </div>

        <div 
           className="heading-editorial breathe-subtle-3"
           style={{ 
             position: 'absolute', 
             bottom: '20%', 
             fontSize: '1.25rem', 
             letterSpacing: '12px', 
             color: 'rgba(255,255,255,0.8)',
             opacity: loadProgress === 100 && !isReady ? 1 : 0,
             transition: 'opacity 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s',
             pointerEvents: 'none'
           }}
        >
          Engineering in Motion.
        </div>
      </div>

      <Navigation />
      
      <div 
         className="volumetric-lighting-container" 
         style={{
           position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
           transform: 'translate(calc(var(--mouse-norm-x, 0) * -40px), calc(var(--mouse-norm-y, 0) * -40px))',
           willChange: 'transform'
         }}
      >
        <div className="volumetric-lighting"></div>
      </div>

      <div id="main-scroll-container" style={{ height: '4500vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: 'var(--color-bg)' }}>
          
          <CanvasSequence onLoadProgress={setLoadProgress} frameCount={286} />
          
          {/* Adaptive Environmental Reflection over Vehicle */}
          <div 
             className="environmental-lighting"
             style={{
               position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
               background: 'radial-gradient(ellipse at calc(50% + (var(--mouse-norm-x, 0) * -15%)) calc(50% + (var(--mouse-norm-y, 0) * -15%)), rgba(255,255,255,0.06) 0%, transparent 60%)',
               mixBlendMode: 'overlay',
               opacity: 'var(--reflection-intensity, 1)'
             }}
          ></div>

          <AmbientParticles />

          {/* Master UI Layer */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
            
            {/* Chapter Markers */}
            <ChapterMarker num="002" title="INTRODUCTION" />
            <ChapterMarker num="003" title="ENGINEERING" />
            <ChapterMarker num="004" title="POWERTRAIN" />
            <ChapterMarker num="005" title="REASSEMBLY" />
            <ChapterMarker num="006" title="TECHNICAL DATA" />
            <ChapterMarker num="007" title="LEGACY" />
            <ChapterMarker num="008" title="TIMELINE" />
            <ChapterMarker num="009" title="ARCHIVE" />
            
            {/* SCENE 1: Hero */}
            <div className="chapter-layer scene-hero" style={{ gap: '1rem' }}>
              <div className="breathe-subtle-1">
                <h1 className="heading-hero text-glow" style={{ margin: 0 }}>NISSAN SKYLINE GT-R R34</h1>
              </div>
              <div className="breathe-subtle-2">
                <p className="subheading-hero" style={{ margin: 0 }}>The Legend Reimagined.</p>
              </div>
            </div>

            <div 
              ref={scrollIndicatorRef}
              className="scroll-indicator breathe-subtle-3"
              style={{ transition: 'opacity 2s ease-out' }}
            >
              <div className="blueprint-label">001</div>
              <span className="scroll-text" style={{ letterSpacing: '6px', fontSize: '0.65rem' }}>BEGIN</span>
              <div className="scroll-line-container">
                <div className="scroll-dot"></div>
              </div>
            </div>

            {/* SCENE 2: Cinematic Specifications */}
            <div className="chapter-layer scene-specs">
              <div className="spec-1" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-1">RB26DETT</div>
              </div>
              <div className="spec-2" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-2" style={{ fontSize: '4rem' }}>Twin Turbo Inline-6</div>
              </div>
              <div className="spec-3" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-3" style={{ fontSize: '4.5rem' }}>ATTESA E-TS AWD</div>
              </div>
              <div className="spec-4" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-1" style={{ fontSize: '4rem' }}>Legendary Performance</div>
              </div>
            </div>

            {/* SCENE 3: Engineering Breakdown */}
            <div className="chapter-layer scene-engineering">
              <EngineeringAnnotation className="anno-engine left" title="ENGINE" top="30%" left="15%" lineDirection="right" lineLength={120} breatheClass="breathe-subtle-1" />
              <EngineeringAnnotation className="anno-turbo left" title="TWIN TURBO" top="45%" left="12%" lineDirection="right" lineLength={150} breatheClass="breathe-subtle-2" />
              <EngineeringAnnotation className="anno-front-diff left" title="FRONT DIFFERENTIAL" top="65%" left="10%" lineDirection="right" lineLength={180} breatheClass="breathe-subtle-3" />
              <EngineeringAnnotation className="anno-brake left" title="BRAKE SYSTEM" top="80%" left="18%" lineDirection="right" lineLength={100} breatheClass="breathe-subtle-1" />

              <EngineeringAnnotation className="anno-trans right" title="TRANSMISSION" top="35%" right="15%" lineDirection="left" lineLength={140} breatheClass="breathe-subtle-2" />
              <EngineeringAnnotation className="anno-suspension right" title="SUSPENSION" top="55%" right="12%" lineDirection="left" lineLength={160} breatheClass="breathe-subtle-3" />
              <EngineeringAnnotation className="anno-rear-diff right" title="REAR DIFFERENTIAL" top="75%" right="10%" lineDirection="left" lineLength={200} breatheClass="breathe-subtle-1" />
              
              <EngineeringAnnotation className="anno-chassis" title="CHASSIS" top="15%" right="25%" lineDirection="bottom" lineLength={80} breatheClass="breathe-subtle-2" />
              <EngineeringAnnotation className="anno-body" title="BODY PANEL" top="20%" left="25%" lineDirection="bottom" lineLength={90} breatheClass="breathe-subtle-3" />
            </div>

            {/* SCENE 4: Engine Showcase */}
            <div className="chapter-layer scene-engine-showcase">
              <div className="engine-showcase-1" style={{ position: 'absolute', opacity: 0 }}>
                <div className="breathe-subtle-1" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="heading-editorial text-glow" style={{ fontSize: '7rem', color: '#fff', letterSpacing: '24px' }}>RB26DETT</div>
                  <div style={{ fontSize: '0.75rem', letterSpacing: '6px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Legendary Inline-6 Architecture</div>
                </div>
              </div>
              <div className="engine-showcase-2" style={{ position: 'absolute', opacity: 0 }}>
                <div className="breathe-subtle-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="heading-editorial text-glow" style={{ fontSize: '9rem', color: '#fff', letterSpacing: '32px' }}>2.6L</div>
                  <div style={{ fontSize: '0.75rem', letterSpacing: '6px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Precise Displacement</div>
                </div>
              </div>
              <div className="engine-showcase-3" style={{ position: 'absolute', opacity: 0 }}>
                <div className="breathe-subtle-3" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="heading-editorial text-glow" style={{ fontSize: '6rem', color: '#fff', letterSpacing: '20px' }}>TWIN TURBO</div>
                  <div style={{ fontSize: '0.75rem', letterSpacing: '6px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>Parallel Forced Induction</div>
                </div>
              </div>
            </div>

            {/* SCENE 5: Reassembly */}
            <div className="chapter-layer scene-reassembly">
              <div className="word-precision" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-1" style={{ fontSize: '5rem', letterSpacing: '24px' }}>PRECISION</div>
              </div>
              <div className="word-engineering" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-2" style={{ fontSize: '5rem', letterSpacing: '24px' }}>ENGINEERING</div>
              </div>
              <div className="word-heritage" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-3" style={{ fontSize: '5rem', letterSpacing: '24px' }}>HERITAGE</div>
              </div>
              <div className="word-legend" style={{ position: 'absolute', opacity: 0 }}>
                <div className="heading-editorial text-glow breathe-subtle-1" style={{ fontSize: '5rem', letterSpacing: '24px' }}>LEGEND</div>
              </div>
            </div>

            {/* Editorial: Sequential Specifications */}
          <div className="editorial-engine editorial-block">
            <h3 className="spec-title">Engine</h3>
            <h2 className="spec-value">RB26DETT</h2>
            <p className="engineering-desc" style={{ textAlign: 'center', marginTop: '1rem' }}>2.6L Twin-Turbocharged Inline-6</p>
          </div>
          <div className="editorial-powertrain editorial-block">
            <h3 className="spec-title">Powertrain</h3>
            <h2 className="spec-value">ATTESA E-TS PRO</h2>
            <p className="engineering-desc" style={{ textAlign: 'center', marginTop: '1rem' }}>Advanced All-Wheel Drive System</p>
          </div>
          <div className="editorial-performance editorial-block">
            <h3 className="spec-title">Performance</h3>
            <h2 className="spec-value">276 HP</h2>
            <p className="engineering-desc" style={{ textAlign: 'center', marginTop: '1rem' }}>289 lb-ft Torque / 0-60 mph in 4.8s</p>
          </div>
          <div className="editorial-dimensions editorial-block">
            <h3 className="spec-title">Dimensions</h3>
            <h2 className="spec-value">181.1" L</h2>
            <p className="engineering-desc" style={{ textAlign: 'center', marginTop: '1rem' }}>70.3" W / 53.5" H / 104.9" Wheelbase</p>
          </div>
          <div className="editorial-chassis editorial-block">
            <h3 className="spec-title">Chassis</h3>
            <h2 className="spec-value">BNR34</h2>
            <p className="engineering-desc" style={{ textAlign: 'center', marginTop: '1rem' }}>Reinforced multi-link suspension with Super HICAS</p>
          </div>
          <div className="editorial-production editorial-block">
            <h3 className="spec-title">Production</h3>
            <h2 className="spec-value">1999–2002</h2>
            <p className="engineering-desc" style={{ textAlign: 'center', marginTop: '1rem' }}>11,578 Units Produced Globally</p>
          </div>

          {/* Editorial: The Legacy */}
          <div className="editorial-legacy editorial-block">
            <p className="engineering-desc" style={{ textAlign: 'center', fontSize: '1.8rem', lineHeight: '2', letterSpacing: '2px', maxWidth: '800px', fontWeight: 200, color: 'var(--color-text-primary)' }}>
              An icon defined by unyielding precision.
            </p>
          </div>
          <div className="editorial-legacy-2 editorial-block">
            <p className="engineering-desc" style={{ textAlign: 'center', fontSize: '1.8rem', lineHeight: '2', letterSpacing: '2px', maxWidth: '800px', fontWeight: 200, color: 'var(--color-text-primary)' }}>
              Born on the track. Perfected on the street.
            </p>
          </div>
          <div className="editorial-legacy-3 editorial-block">
            <p className="engineering-desc" style={{ textAlign: 'center', fontSize: '1.8rem', lineHeight: '2', letterSpacing: '2px', maxWidth: '800px', fontWeight: 200, color: 'var(--color-text-primary)' }}>
              A technological masterpiece that redefined modern automotive history.
            </p>
          </div>

          {/* Editorial: Milestones Timeline */}
          <div className="editorial-timeline editorial-block" style={{ flexDirection: 'row', gap: '4rem', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', textAlign: 'right' }}>
              <div className="timeline-item timeline-1">
                <h3 className="spec-title">1999</h3>
                <p className="engineering-desc" style={{ fontSize: '1rem' }}>R34 GT-R Global Launch</p>
              </div>
              <div className="timeline-item timeline-2">
                <h3 className="spec-title">2000</h3>
                <p className="engineering-desc" style={{ fontSize: '1rem' }}>V-Spec II Introduced</p>
              </div>
              <div className="timeline-item timeline-3">
                <h3 className="spec-title">2002</h3>
                <p className="engineering-desc" style={{ fontSize: '1rem' }}>M-Spec Nür Final Edition</p>
              </div>
            </div>
            
            <div style={{ width: '1px', height: '250px', background: 'rgba(255,255,255,0.1)' }} className="timeline-line"></div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', textAlign: 'left', marginTop: '4rem' }}>
              <div className="timeline-item timeline-4">
                <h3 className="spec-title">2005</h3>
                <p className="engineering-desc" style={{ fontSize: '1rem' }}>Nismo Z-Tune Release</p>
              </div>
              <div className="timeline-item timeline-5">
                <h3 className="spec-title">Today</h3>
                <p className="engineering-desc" style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>The Legend Continues</p>
              </div>
            </div>
          </div>

          {/* Editorial: Explore / Resources */}
          <div className="editorial-explore editorial-block">
            <h3 className="spec-title" style={{ marginBottom: '3rem', letterSpacing: '6px' }}>Explore</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center' }}>
              <span className="explore-link">Official Nissan Website</span>
              <span className="explore-link">Nissan Heritage Collection</span>
              <span className="explore-link">Technical Specifications</span>
              <span className="explore-link">Original Brochure Archives</span>
              <span className="explore-link">Instagram</span>
            </div>
          </div>

          {/* SCENE 6: Final Scene */}
          <div className="chapter-layer scene-final" style={{ opacity: 0, paddingBottom: '10%' }}>
            <div className="breathe-subtle-1">
              <h1 className="text-glow" style={{ fontSize: '8rem', fontWeight: 900, letterSpacing: '24px', margin: 0, color: '#fff', transform: 'scale(1.1)' }}>NISSAN</h1>
            </div>
            <div className="breathe-subtle-2" style={{ display: 'flex', gap: '3rem', marginTop: '2rem' }}>
              <p style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '8px', color: 'rgba(255,255,255,0.8)', margin: 0 }}>Built for Drivers.</p>
              <p style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '8px', color: 'rgba(255,255,255,0.8)', margin: 0 }}>Remembered by Legends.</p>
            </div>
          </div>

          {/* Closing Sequence */}
          <div className="closing-sequence" style={{
            position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            zIndex: 10, pointerEvents: 'none'
          }}>
            <div className="marker-010" style={{ opacity: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
              <div className="blueprint-label">010</div>
            </div>
            <h1 className="closing-text breathe-subtle-1" style={{
              fontSize: '4rem',
              fontWeight: 200,
              letterSpacing: '14px',
              color: 'var(--color-text-primary)',
              textAlign: 'center',
              lineHeight: 1.4,
              opacity: 0,
              margin: 0
            }}>
              THE LEGEND<br/>
              NEVER STOPS MOVING.
            </h1>
          </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
