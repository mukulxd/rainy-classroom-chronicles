import { useState, useEffect } from "react";
import { Calendar } from "lucide-react";

const DateDisplay = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="flex items-center space-x-2 text-foreground/80">
      <Calendar className="w-5 h-5 text-rain-primary" />
      <div>
        <div className="font-medium text-sm">{formatDate(currentDate)}</div>
        <div className="text-xs text-muted-foreground">{formatTime(currentDate)}</div>
      </div>
    </div>
  );
};

export default DateDisplay;