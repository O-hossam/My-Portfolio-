'use client';
import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setHidden(true), 1800);
    const timer2 = setTimeout(() => setRemoved(true), 2400);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (removed) return null;

  return (
    <div className={`loading-screen ${hidden ? 'hidden' : ''}`}>
      <div className="loader">
        <div className="loader-name">
          Omar<span>.</span>
        </div>
        <div className="loader-bar"></div>
      </div>
    </div>
  );
}
