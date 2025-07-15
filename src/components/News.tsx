import { Megaphone, Pin, Calendar } from "lucide-react";
import GlassCard from "./GlassCard";

const News = () => {
  const announcements = [
    {
      id: 1,
      title: "Winter Break Notice",
      content: "School will remain closed from December 25th to January 2nd for winter holidays.",
      date: "Dec 15, 2024",
      pinned: true,
      type: "holiday"
    },
    {
      id: 2,
      title: "Board Exam Registration",
      content: "Class 12 students must complete CBSE board exam registration by December 20th.",
      date: "Dec 12, 2024",
      pinned: true,
      type: "exam"
    },
    {
      id: 3,
      title: "Science Exhibition",
      content: "Annual science exhibition will be held on January 15th. Interested students can register.",
      date: "Dec 10, 2024",
      pinned: false,
      type: "event"
    },
    {
      id: 4,
      title: "Parent-Teacher Meeting",
      content: "PTM scheduled for December 22nd from 10 AM to 2 PM for all classes.",
      date: "Dec 8, 2024",
      pinned: false,
      type: "meeting"
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'holiday': return '🏖️';
      case 'exam': return '📝';
      case 'event': return '🎉';
      case 'meeting': return '👥';
      default: return '📢';
    }
  };

  return (
    <GlassCard className="animate-fade-in-up [animation-delay:0.6s]">
      <div className="flex items-center space-x-3 mb-6">
        <Megaphone className="w-6 h-6 text-rain-primary" />
        <h2 className="text-2xl font-semibold">News & Announcements</h2>
      </div>
      
      <div className="space-y-4">
        {announcements.map((news) => (
          <div
            key={news.id}
            className={`p-4 rounded-xl border transition-all duration-300 hover:shadow-glass hover:bg-secondary/50 ${
              news.pinned 
                ? 'bg-cozy/10 border-cozy/30 shadow-cozy/20' 
                : 'bg-secondary/30 border-border/20'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="text-lg">{getTypeIcon(news.type)}</span>
                <span className="text-sm font-medium">{news.title}</span>
                {news.pinned && <Pin className="w-3 h-3 text-cozy" />}
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span>{news.date}</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">{news.content}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

export default News;