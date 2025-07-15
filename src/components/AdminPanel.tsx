import { useState } from "react";
import { Shield, Lock, Eye, Edit, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import GlassCard from "./GlassCard";
import { useToast } from "@/hooks/use-toast";

const AdminPanel = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const { toast } = useToast();

  const pendingSubmissions = [
    {
      id: 1,
      type: 'daily-update',
      subject: 'English',
      title: 'Literature Discussion',
      content: 'We discussed the themes in Chapter 6 today.',
      studentName: 'Rohit Sharma',
      submittedAt: '2 hours ago'
    },
    {
      id: 2,
      type: 'homework',
      subject: 'Accountancy',
      title: 'Balance Sheet Assignment',
      content: 'Complete exercises 1-3 from chapter 8 by Friday.',
      studentName: 'Priya Patel',
      submittedAt: '4 hours ago'
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.email === 'hecker404@proton.me' && loginData.password) {
      setIsAuthenticated(true);
      toast({
        title: "Login Successful",
        description: "Welcome to the admin panel",
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid credentials",
        variant: "destructive"
      });
    }
  };

  const handleAction = (action: string, submissionId: number) => {
    toast({
      title: "Action Completed",
      description: `Submission ${action} successfully`,
    });
  };

  if (!isAuthenticated) {
    return (
      <GlassCard className="animate-fade-in-up [animation-delay:1s] max-w-md mx-auto">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="w-6 h-6 text-rain-primary" />
          <h2 className="text-2xl font-semibold">Admin Access</h2>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label htmlFor="email">Admin Email</Label>
            <Input
              id="email"
              type="email"
              value={loginData.email}
              onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="hecker404@proton.me"
              className="bg-secondary/30 border-border/30 focus:bg-secondary/50"
            />
          </div>
          
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={loginData.password}
              onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
              placeholder="Enter password"
              className="bg-secondary/30 border-border/30 focus:bg-secondary/50"
            />
          </div>
          
          <Button type="submit" className="w-full bg-gradient-accent hover:opacity-90">
            <Lock className="w-4 h-4 mr-2" />
            Access Admin Panel
          </Button>
        </form>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="animate-fade-in-up [animation-delay:1s]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Shield className="w-6 h-6 text-rain-primary" />
          <h2 className="text-2xl font-semibold">Admin Panel</h2>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setIsAuthenticated(false)}
          className="bg-secondary/30 border-border/30 hover:bg-secondary/50"
        >
          Logout
        </Button>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center space-x-2">
          <Eye className="w-5 h-5" />
          <span>Pending Submissions ({pendingSubmissions.length})</span>
        </h3>
        
        {pendingSubmissions.map((submission) => (
          <div
            key={submission.id}
            className="p-4 bg-secondary/30 rounded-xl border border-border/20 transition-all duration-300 hover:bg-secondary/50"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2 py-1 bg-rain-primary/20 text-rain-primary rounded text-xs font-medium">
                    {submission.type.replace('-', ' ').toUpperCase()}
                  </span>
                  {submission.subject && (
                    <span className="text-sm text-muted-foreground">• {submission.subject}</span>
                  )}
                </div>
                <h4 className="font-medium">{submission.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  By {submission.studentName} • {submission.submittedAt}
                </p>
              </div>
            </div>
            
            <p className="text-sm mb-4 p-3 bg-background/50 rounded-lg">{submission.content}</p>
            
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                onClick={() => handleAction('approved', submission.id)}
                className="bg-rain-secondary/80 hover:bg-rain-secondary text-background"
              >
                <Check className="w-3 h-3 mr-1" />
                Approve
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleAction('edited', submission.id)}
                className="bg-secondary/30 border-border/30 hover:bg-secondary/50"
              >
                <Edit className="w-3 h-3 mr-1" />
                Edit
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleAction('rejected', submission.id)}
                className="bg-destructive/20 border-destructive/30 hover:bg-destructive/30 text-destructive"
              >
                <X className="w-3 h-3 mr-1" />
                Reject
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleAction('deleted', submission.id)}
                className="bg-destructive/20 border-destructive/30 hover:bg-destructive/30 text-destructive"
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        ))}
        
        {pendingSubmissions.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Eye className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No pending submissions</p>
          </div>
        )}
      </div>
    </GlassCard>
  );
};

export default AdminPanel;