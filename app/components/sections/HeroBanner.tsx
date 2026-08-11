"use client";

import { cn } from "app/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "motion/react";

export interface HeroSlide {
  image: string;
  title?: string;
  subTitle?: string;
  description?: string;
}

export interface HeroBannerProps {
  slides?: HeroSlide[];
  slideDuration?: number;
}

const defaultSlides: HeroSlide[] = [
  {
    image: '/hero-image.jpg',
    title: 'The memories that linger.',
    description: 'Fragrance crafted to become unforgettable.'
  },
  {
    image: '/hero-image2.jpg',
    title: 'A scent worth remembering.',
    description: 'Crafted for moments that deserve to linger.',
  }
];

export const HeroBanner = ({ slides = defaultSlides, slideDuration = 5000 }: HeroBannerProps) => {
  const [current, setCurrent] = useState(0);
  const ringRefs = useRef<(SVGCircleElement | null)[]>([]);
  const containerRef = useRef<HTMLElement>(null);
  const activeRingRef = useRef<SVGCircleElement | null>(null);

  
  const dragX = useMotionValue(0);
  const isAnimating = useRef(false);

  const getIndex = useCallback((index: number) => {
    return ((index % slides.length) + slides.length) % slides.length;
  }, [slides.length]);

  const goToNext = useCallback(() => {
    if (isAnimating.current || slides.length <= 1) return;
    isAnimating.current = true;
    const width = containerRef.current?.offsetWidth || window.innerWidth;
    
    animate(dragX, -width, {
      type: "spring",
      stiffness: 300,
      damping: 30,
      onComplete: () => {
        dragX.set(0);
        setCurrent((prev) => getIndex(prev + 1));
        isAnimating.current = false;
      }
    });
  }, [slides.length, dragX, getIndex]);

  const goToPrevious = useCallback(() => {
    if (isAnimating.current || slides.length <= 1) return;
    isAnimating.current = true;
    const width = containerRef.current?.offsetWidth || window.innerWidth;
    
    animate(dragX, width, {
      type: "spring",
      stiffness: 300,
      damping: 30,
      onComplete: () => {
        dragX.set(0);
        setCurrent((prev) => getIndex(prev - 1));
        isAnimating.current = false;
      }
    });
  }, [slides.length, dragX, getIndex]);

  // Handle the SVG circle animation and autoplay
  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    
    const activeRing = ringRefs.current[current];
    if (!activeRing) {
      const timer = setInterval(goToNext, slideDuration);
      return () => clearInterval(timer);
    }

    activeRingRef.current = activeRing

    activeRing.style.animation = 'none';
    void activeRing.offsetWidth;
    activeRing.style.animation = `progress ${slideDuration}ms linear forwards`;

    const handleAnimationEnd = () => {
      goToNext();
    };

    activeRing.addEventListener('animationend', handleAnimationEnd);

    return () => {
      activeRing.removeEventListener('animationend', handleAnimationEnd)
      activeRing.style.animation = 'none';
    };
  }, [current, goToNext, slideDuration, slides, goToPrevious]);

  const handleDotClick = (index: number) => {
    if (isAnimating.current || index === current || slides.length <= 1) return;
    
    isAnimating.current = true;
    const difference = index - current;
    const width = containerRef.current?.offsetWidth || window.innerWidth;
    
    animate(dragX, -width * difference, {
      type: "spring",
      stiffness: 300,
      damping: 30,
      onComplete: () => {
        dragX.set(0);
        setCurrent(index);
        isAnimating.current = false;
      }
    });
  };

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    if (isAnimating.current || slides.length <= 1) return;
    const swipe = Math.abs(offset.x) * velocity.x;
    const swipeThreshold = 10000;
    
    if (swipe < -swipeThreshold || offset.x < -75) {
      goToNext();
    } else if (swipe > swipeThreshold || offset.x > 75) {
      goToPrevious();
    } else {
      animate(dragX, 0, { type: "spring", stiffness: 300, damping: 30 });
    }

    if (activeRingRef.current && !isAnimating.current) {
      activeRingRef.current.style.animationPlayState = 'running';
    }
    
  };

  if (!slides || slides.length === 0) {
    return null;
  }

  const currentSlide = slides[current];
  const prevSlide = slides[getIndex(current - 1)];
  const nextSlide = slides[getIndex(current + 1)];

  return (
    <section 
      ref={containerRef}
      className="relative flex flex-col items-center justify-end min-h-screen overflow-hidden bg-gray-900"
    >
      
      {/* Seamless Infinite Slider Track */}
      <motion.div
        className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing w-full h-full"
        onDragStart={() => {
          if(ringRefs.current[current])
          ringRefs.current[current]!.style.animationPlayState = 'paused';
        }}
        onDragEnd={handleDragEnd}
        drag={slides.length > 1 ? "x" : false}
        style={{ x: dragX }}
      >
        {/* Previous Slide */}
        {slides.length > 1 && (
          <div className="absolute top-0 bottom-0 w-full pointer-events-none" style={{ left: '-100%' }}>
            <img
              src={prevSlide.image}
              alt={prevSlide.title || "Previous Slide"}
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}

        {/* Current Slide */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={currentSlide.image}
            alt={currentSlide.title || "Hero Background"}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Next Slide */}
        {slides.length > 1 && (
          <div className="absolute top-0 bottom-0 w-full pointer-events-none" style={{ left: '100%' }}>
            <img
              src={nextSlide.image}
              alt={nextSlide.title || "Next Slide"}
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-black/30 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        )}
      </motion.div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-start justify-end w-full px-8 pb-32 md:pb-40 text-left md:px-16 lg:px-24 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            className="max-w-3xl pointer-events-auto"
          >
            {currentSlide.subTitle && (
              <p className="text-white/80 text-lg md:text-xl mb-4 tracking-[0.2em] uppercase drop-shadow-sm font-semibold">
                {currentSlide.subTitle}
              </p>
            )}
            {currentSlide.title && (
              <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.1] font-['Agbalumo'] drop-shadow-lg">
                {currentSlide.title}
              </h1>
            )}
            {currentSlide.description && (
              <p className="text-white/90 text-lg md:text-2xl mb-8 leading-relaxed font-['Story'] drop-shadow-md max-w-2xl">
                {currentSlide.description}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination */}
      {slides.length > 1 && (
        <div className="absolute bottom-12 left-0 right-0 z-20 flex flex-row justify-center items-center gap-6">
          <style>
            {`
              @keyframes progress {
                from { stroke-dashoffset: 63; }
                to { stroke-dashoffset: 0; }
              }
            `}
          </style>
          {slides.map((_, index) => (
            <div 
              key={index}
              onClick={() => handleDotClick(index)}
              className="relative flex items-center justify-center w-10 h-10 cursor-pointer group" 
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={cn(
                    "transition-colors duration-300",
                    current === index ? "text-white/30" : "text-transparent group-hover:text-white/20"
                  )}
                />
                <circle
                  ref={(el) => {
                     ringRefs.current[index] = el;
                  }}
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="63"
                  strokeDashoffset="63"
                  className={cn(
                    current === index ? "text-white" : "opacity-0"
                  )}
                />
              </svg>
              <div 
                className={cn(
                  "h-2 w-2 rounded-full transition-all duration-300",
                  current === index ? "bg-white scale-125" : "bg-white/50 group-hover:bg-white/80 group-hover:scale-110"
                )} 
              />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}