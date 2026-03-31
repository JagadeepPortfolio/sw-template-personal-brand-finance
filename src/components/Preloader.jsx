'use client';
import { useState, useEffect } from 'react';

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${done ? 'done' : ''}`}>
      <div className="preloader-text">
        VIKRAM RAO
      </div>
    </div>
  );
}
