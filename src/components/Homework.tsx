import { FileText, CheckCircle, AlertCircle } from "lucide-react";
import GlassCard from "./GlassCard";

const Homework = () => {
  const assignments = [
    {
      id: 1,
      subject: "English",
      task: "Write a character analysis of Maharaja in 'The Tiger King' (300 words)",
      dueDate: "Tomorrow",
      priority: "high",
      completed: false
    },
    {
      id: 2,
      subject: "Accountancy",
      task: "Solve Exercise 3.1 - Partnership Accounts (Questions 1-5)",
      dueDate: "Day after tomorrow",
      priority: "medium",
      completed: false
    },
    {
      id: 3,
      subject: "Economics",
      task: "Prepare notes on Consumer Equilibrium Theory",
      dueDate: "This weekend",
      priority: "medium",
      completed: true
    },
    {
      id: 4,
      subject: "Business Studies",
      task: "Case study analysis: Marketing strategies of local businesses",
      dueDate: "Next week",
      priority: "low",
      completed: false
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-cozy';
      case 'low': return 'text-rain-secondary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <GlassCard className="animate-fade-in-up [animation-delay:0.4s]">
      <div className="flex items-center space-x-3 mb-6">
        <FileText className="w-6 h-6 text-rain-primary" />
        <h2 className="text-2xl font-semibold">Homework</h2>
      </div>
      
      <div className="space-y-4">
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            className={`p-4 rounded-xl border transition-all duration-300 hover:shadow-glass ${
              assignment.completed 
                ? 'bg-secondary/20 border-border/10 opacity-70' 
                : 'bg-secondary/30 border-border/20 hover:bg-secondary/50'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                {assignment.completed ? (
                  <CheckCircle className="w-4 h-4 text-rain-secondary flex-shrink-0" />
                ) : (
                  <AlertCircle className={`w-4 h-4 flex-shrink-0 ${getPriorityColor(assignment.priority)}`} />
                )}
                <span className="text-sm font-medium text-rain-primary">{assignment.subject}</span>
              </div>
              <span className="text-xs text-muted-foreground">{assignment.dueDate}</span>
            </div>
            <p className={`text-sm leading-relaxed ${assignment.completed ? 'line-through opacity-60' : ''}`}>
              {assignment.task}
            </p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
};

export default Homework;