import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export interface ParallaxAssetProps {
  src: string;
  alt: string;
  speed?: number; // Multiplicador de velocidad para el parallax
  className?: string; // Clases estáticas de posicionamiento y tamaño
}

export const ParallaxAsset: React.FC<ParallaxAssetProps> = ({ 
  src, 
  alt, 
  speed = 1, 
  className = "" 
}) => {
  const ref = useRef<HTMLImageElement>(null);

  // Vinculamos el scroll a la ventana para el bounding del elemento
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Mapeamos el progreso (0 a 1) a un offset asimétrico en %
  // El offset base de 15% se multiplica por el 'speed'
  const yOffsetStart = -15 * speed;
  const yOffsetEnd = 15 * speed;
  const yTransform = useTransform(
    scrollYProgress, 
    [0, 1], 
    [`${yOffsetStart}%`, `${yOffsetEnd}%`]
  );

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      // will-change-transform se declara estático para forzar hardware acceleration 
      // (60fps Mandate)
      className={`will-change-transform ${className}`}
      style={{ y: yTransform }}
    />
  );
};

export default ParallaxAsset;
