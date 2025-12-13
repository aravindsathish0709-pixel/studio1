"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const InteractiveHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const newHeart = {
        id: Date.now() + Math.random(),
        x: clientX,
        y: clientY,
        size: Math.random() * 20 + 10,
        rotation: Math.random() * 360 - 180,
      };

      // Add new heart
      setHearts((currentHearts) => [...currentHearts, newHeart]);

      // Clean up old hearts after animation
      setTimeout(() => {
        setHearts((currentHearts) => currentHearts.filter(h => h.id !== newHeart.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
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
              duration: 1, 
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
