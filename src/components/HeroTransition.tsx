import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const HeroTransition: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Orquestación Matemática: useScroll vinculado al contenedor.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Mapear el scrollYProgress [0, 0.3] a la opacidad/escala de la máscara SVG.
  // Start (0%): Escala a 100 (la palabra recortada es inmensa, revelando el video por completo).
  // End (30%): Escala a 1 (tamaño normal, el negro cubre la pantalla, el video sólo se ve dentro de 'MAYRALA').
  const maskScale = useTransform(scrollYProgress, [0, 0.3], [100, 1]);
  const maskOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[200vh] w-full bg-black">
      {/* Sticky container para fijar la escena cinematográfica */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Layer 1 & Layer 2: Fondo Negro y Elemento Video */}
        <div className="absolute inset-0 bg-black z-0">
          <video
            src="/hero-background.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Layer 3: Máscara SVG Invertida con Framer Motion */}
        <motion.div
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          style={{
            scale: maskScale,
            opacity: maskOpacity,
            willChange: 'transform, opacity',
            transformOrigin: 'center center'
          }}
        >
          <svg
            className="w-full h-full absolute inset-0"
            viewBox="0 0 1920 1080"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <mask id="text-mask" x="0" y="0" width="100%" height="100%">
                {/* 
                  El rectángulo blanco significa que la capa principal se renderizará (opaca).
                */}
                <rect x="0" y="0" width="100%" height="100%" fill="white" />
                {/* 
                  El texto negro "agujera" el bloque blanco, 
                  haciendo que esa sección sea 100% transparente en el renderizado final para mostrar el video.
                */}
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="black"
                  className="font-bold tracking-[0.2em]"
                  style={{
                    fontSize: '14rem',
                    fontFamily: "var(--font-serif, 'Playfair Display', serif)"
                  }}
                >
                  MAYRALA
                </text>
              </mask>
            </defs>
            
            {/* El bloque negro masivo que cubre todo usando el mask con el hueco tipográfico */}
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="#000000"
              mask="url(#text-mask)"
            />
          </svg>
        </motion.div>
        
      </div>
    </div>
  );
};

export default HeroTransition;
