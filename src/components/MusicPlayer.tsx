import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.loop = true;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          console.log("Audio autoplay blocked by browser");
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <Button
        onClick={togglePlay}
        variant="outline"
        size="sm"
        className="glass-shimmer bg-card/60 backdrop-blur-md border-border/30 hover:bg-card/80 transition-all duration-300"
      >
        <Volume2 className="w-4 h-4 mr-2" />
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        <span className="ml-2 text-sm">Lofi</span>
      </Button>
      
      <audio
        ref={audioRef}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/past.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default MusicPlayer;