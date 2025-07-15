import { useEffect, useState } from "react";

const RainEffect = () => {
  const [raindrops, setRaindrops] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const drops: Array<{ id: number; left: number; delay: number; duration: number }> = [];
    for (let i = 0; i < 100; i++) {
      drops.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 0.8 + Math.random() * 0.4
      });
    }
    setRaindrops(drops);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {raindrops.map((drop) => (
        <div
          key={drop.id}
          className="absolute w-0.5 h-8 bg-gradient-to-b from-rain-primary/40 to-transparent"
          style={{
            left: `${drop.left}%`,
            animationName: Math.random() > 0.5 ? 'rain-drop' : 'rain-drop-2',
            animationDuration: `${drop.duration}s`,
            animationDelay: `${drop.delay}s`,
            animationIterationCount: 'infinite'
          }}
        />
      ))}
      
      <div className="absolute inset-0 bg-gradient-to-b from-fog/20 via-transparent to-fog/10 animate-fog-drift" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-glass/5 to-transparent animate-glass-shimmer" />
    </div>
  );
};

export default RainEffect;