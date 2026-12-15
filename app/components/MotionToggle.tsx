'use client';

import { useEffect, useState } from 'react';

export default function MotionToggle() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    document.documentElement.style.setProperty('--motion', enabled ? 'normal' : '0');
  }, [enabled]);

  return (
    <div className="motion-toggle">
      <div
        className="pill hover:bg-[#0B0C0E] transition-colors cursor-pointer select-none"
        onClick={() => setEnabled((p) => !p)}
      >
        <span className={`dot ${enabled ? 'bg-[#D4A373] animate-pulse-ring' : 'bg-[#8A8D93]'}`} />
        <span>{enabled ? 'MOTION ON' : 'MOTION OFF'}</span>
      </div>
    </div>
  );
}