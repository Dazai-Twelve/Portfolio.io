import { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CursorCat() {
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const catRef = useRef<HTMLDivElement>(null);
  
  // Track movement state
  const [isMoving, setIsMoving] = useState(false);
  const movementTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Smooth springs for position - slower damping for the "trailing" effect
  const springX = useSpring(0, { stiffness: 100, damping: 20 });
  const springY = useSpring(0, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Determine direction
      setDirection(e.clientX > springX.get() ? 'right' : 'left');
      
      // Update target
      springX.set(e.clientX);
      springY.set(e.clientY);

      // Animation state
      setIsMoving(true);
      if (movementTimeout.current) clearTimeout(movementTimeout.current);
      movementTimeout.current = setTimeout(() => setIsMoving(false), 200);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (movementTimeout.current) clearTimeout(movementTimeout.current);
    };
  }, [springX, springY]);

  // SVG Pixel Cat
  const pixelCat = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" fill="white">
      <path d="M4 2h1v1h1v1h1v1H6v1H5v1H4v1H3v1H2v-1H1V7h1V6h1V5h1V4H3V3h1z" />
      <path d="M12 2h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h1v-1h1V6h1V5h1V4h-1V3h1z" />
      <path d="M5 8h6v1H5z" />
      <path fill="black" d="M3 6h1v1H3zm9 0h1v1h-1z" />
      <path fill="#fca5a5" d="M6 9h4v1H6z" />
    </svg>
  `;

  return (
    <motion.div
      ref={catRef}
      className="fixed top-0 left-0 pointer-events-none z-[100] hidden md:block drop-shadow-md"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          scaleX: direction === 'left' ? -1 : 1,
          y: isMoving ? [0, -5, 0] : 0, // Bob up and down while moving
        }}
        transition={{
          y: { duration: 0.2, repeat: isMoving ? Infinity : 0 }
        }}
        className="relative"
      >
        <div 
          dangerouslySetInnerHTML={{ __html: pixelCat }}
          className="relative top-4 left-4" // Offset slightly from exact cursor tip
        />
        
        {/* Sleeping Zs when not moving */}
        {!isMoving && (
          <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 0], y: -20, x: direction === 'left' ? -10 : 10 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-4 text-white font-mono text-xs font-bold"
            style={{ [direction === 'left' ? 'right' : 'left']: '50%' }}
          >
            Z
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
