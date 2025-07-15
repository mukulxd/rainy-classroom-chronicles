import { BookOpen, Clock } from "lucide-react";
import GlassCard from "./GlassCard";

const DailyUpdates = () => {
  const updates = [
    {
      id: 1,
      time: "09:30 AM",
      subject: "English",
      description: "Discussed Chapter 5: The Tiger King. Analyzed themes of power and irony.",
      date: "Today"
    },
    {
      id: 2,
      time: "11:00 AM",
      subject: "Accountancy",
      description: "Completed Partnership accounts - Profit & Loss distribution methods.",
      date: "Today"
    },
    {
      id: 3,
      time: "02:15 PM",
      subject: "Economics",
      description: "Market equilibrium concepts and demand-supply curve analysis.",
      date: "Yesterday"
    }
  ];

  return (
    <GlassCard className="animate-fade-in-up [animation-delay:0.2s]">
      <div className="flex items-center space-x-3 mb-6">
        <BookOpen className="w-6 h-6 text-rain-primary" />
        <h2 className="text-2xl font-semibold">Daily Updates</h2>
      </div>
      
      <div className="space-y-4">
        {updates.map((update) => (
          <div
            key={update.id}
            className="p-4 bg-secondary/30 rounded-xl border border-border/20 transition-all duration-300 hover:bg-secondary/50 hover:shadow-glass"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-rain-primary">{update.subject}</span>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{update.time} • {update.date}</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">{update.description}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

export default DailyUpdates;