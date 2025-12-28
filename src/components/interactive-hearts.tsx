"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const InteractiveHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const createHeart = (x, y) => {
      const newHeart = {
        id: Date.now() + Math.random(),
        x,
        y,
        size: Math.random() * 30 + 20, // Increased size
        rotation: Math.random() * 360 - 180,
      };

      setHearts((currentHearts) => [...currentHearts, newHeart]);

      setTimeout(() => {
        setHearts((currentHearts) => currentHearts.filter(h => h.id !== newHeart.id));
      }, 2000); // Increased duration
    };

    const handleMouseMove = (e) => {
      createHeart(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      // Create a heart for each touch point that moves
      for (let i = 0; i < e.touches.length; i++) {
        createHeart(e.touches[i].clientX, e.touches[i].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-20 pointer-events-none">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ 
              x: heart.x, 
              y: heart.y, 
              opacity: 1, 
              scale: 0,
              rotate: heart.rotation,
            }}
            animate={{ 
              opacity: 0, 
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 1.2
            }}
            transition={{ 
              duration: 2, // Increased duration
              ease: 'easeOut' 
            }}
            style={{ 
              position: 'absolute', 
              left: -heart.size / 2, 
              top: -heart.size / 2
            }}
          >
            <Heart
              className="text-primary"
              fill="hsl(var(--primary) / 0.7)"
              style={{ width: heart.size, height: heart.size }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default InteractiveHearts;
