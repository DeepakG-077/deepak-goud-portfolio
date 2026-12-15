'use client';

import { useEffect, useRef } from 'react';

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lenisRef.current) {
      // Initialize Lenis
      // @ts-ignore
      lenisRef.current = window.lenis;
      // @ts-ignore
      lenisRef.current?.init({
        direction: 'vertical',
        duration: 1.2,
        easing: 'ease-out',
        latency: 0.1,
        multiplier: 1,
        smooth: true,
      });
    }

    return () => {
      // @ts-ignore
      lenisRef.current?.destroy();
    };
  }, []);

  return (
    <div className="lenis" ref={lenisRef}>
      {children}
    </div>
  );
}