import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState('default'); // 'default' | 'pointer' | 'text' | 'card' | 'hidden'
  const [cursorLabel, setCursorLabel] = useState('');
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring physics for smooth follower ring
  const springConfig = { damping: 24, stiffness: 350, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Fast spring for inner dot
  const dotSpringConfig = { damping: 35, stiffness: 1200, mass: 0.1 };
  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);

  useEffect(() => {
    // Only disable if exclusively touch with coarse pointer
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || !(target instanceof HTMLElement)) return;

      // 1. Custom data cursor tag
      const customCursor = target.closest('[data-cursor]');
      if (customCursor) {
        const type = customCursor.getAttribute('data-cursor');
        const label = customCursor.getAttribute('data-cursor-label') || '';
        setCursorState(type || 'pointer');
        setCursorLabel(label);
        return;
      }

      // 2. Interactive clickable items (links, buttons, pills, chips)
      const isClickable = target.closest('a, button, [role="button"], input[type="submit"], input[type="button"], .cursor-pointer, select, summary');
      if (isClickable) {
        setCursorState('pointer');
        setCursorLabel('');
        return;
      }

      // 3. Text inputs & fields
      const isTextInput = target.closest('input[type="text"], input[type="email"], textarea, [contenteditable="true"]');
      if (isTextInput) {
        setCursorState('text');
        setCursorLabel('');
        return;
      }

      // 4. Project / Bento Cards
      const isCard = target.closest('.glow-card, [data-card]');
      if (isCard) {
        setCursorState('card');
        setCursorLabel('');
        return;
      }

      // Default state
      setCursorState('default');
      setCursorLabel('');
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setCursorState('hidden');
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
      setCursorState('default');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (isTouchDevice) return null;

  // Ring styling based on cursor state
  const getRingVariants = () => {
    switch (cursorState) {
      case 'pointer':
        return {
          width: 52,
          height: 52,
          backgroundColor: 'rgba(232, 255, 25, 0.16)',
          borderColor: 'rgba(232, 255, 25, 0.9)',
          borderWidth: '1.5px',
          scale: isClicking ? 0.85 : 1.15,
          boxShadow: '0 0 25px rgba(232, 255, 25, 0.45)',
          opacity: isVisible ? 1 : 0
        };
      case 'card':
        return {
          width: 46,
          height: 46,
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          borderColor: 'rgba(255, 255, 255, 0.65)',
          borderWidth: '1px',
          scale: isClicking ? 0.85 : 1,
          boxShadow: '0 0 20px rgba(255, 255, 255, 0.3)',
          opacity: isVisible ? 1 : 0
        };
      case 'text':
        return {
          width: 24,
          height: 32,
          borderRadius: '4px',
          backgroundColor: 'rgba(232, 255, 25, 0.08)',
          borderColor: 'rgba(232, 255, 25, 0.7)',
          borderWidth: '1.5px',
          scale: 1,
          boxShadow: 'none',
          opacity: isVisible ? 1 : 0
        };
      case 'hidden':
        return {
          width: 0,
          height: 0,
          opacity: 0
        };
      case 'default':
      default:
        return {
          width: 34,
          height: 34,
          backgroundColor: 'rgba(232, 255, 25, 0.04)',
          borderColor: 'rgba(232, 255, 25, 0.45)',
          borderWidth: '1px',
          scale: isClicking ? 0.75 : 1,
          boxShadow: '0 0 12px rgba(232, 255, 25, 0.2)',
          opacity: isVisible ? 1 : 0
        };
    }
  };

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[99999] overflow-hidden select-none transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* 1. Trailing Outer Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center pointer-events-none backdrop-blur-[0.5px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={getRingVariants()}
        transition={{ type: 'spring', damping: 20, stiffness: 350, mass: 0.35 }}
      >
        {cursorLabel && (
          <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-[#f9ffb3]">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      {/* 2. Precision Center Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none bg-[#e8ff19] shadow-[0_0_12px_rgba(232,255,25,0.95)]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorState === 'pointer' ? 6 : cursorState === 'text' ? 2 : 7,
          height: cursorState === 'pointer' ? 6 : cursorState === 'text' ? 14 : 7,
          borderRadius: cursorState === 'text' ? '1px' : '9999px',
          opacity: isVisible && cursorState !== 'hidden' ? 1 : 0,
          scale: isClicking ? 1.4 : 1,
          backgroundColor: cursorState === 'pointer' ? '#f4ff80' : '#e8ff19',
        }}
        transition={{ type: 'spring', damping: 32, stiffness: 1000 }}
      />
    </div>
  );
}
