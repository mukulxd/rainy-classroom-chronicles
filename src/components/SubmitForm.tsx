import { useState } from "react";
import { Send, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import GlassCard from "./GlassCard";
import { useToast } from "@/hooks/use-toast";

const SubmitForm = () => {
  const [formData, setFormData] = useState({
    type: '',
    subject: '',
    title: '',
    content: '',
    studentName: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.type || !formData.title || !formData.content || !formData.studentName) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Submission Sent!",
      description: "Your submission has been sent to admin for review",
    });

    setFormData({
      type: '',
      subject: '',
      title: '',
      content: '',
      studentName: ''
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <GlassCard className="animate-fade-in-up [animation-delay:0.8s]">
      <div className="flex items-center space-x-3 mb-6">
        <Plus className="w-6 h-6 text-rain-primary" />
        <h2 className="text-2xl font-semibold">Submit Information</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="studentName">Your Name *</Label>
            <Input
              id="studentName"
              value={formData.studentName}
              onChange={(e) => handleInputChange('studentName', e.target.value)}
              placeholder="Enter your full name"
              className="bg-secondary/30 border-border/30 focus:bg-secondary/50"
            />
          </div>
          
          <div>
            <Label htmlFor="type">Type *</Label>
            <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
              <SelectTrigger className="bg-secondary/30 border-border/30 focus:bg-secondary/50">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily-update">Daily Update</SelectItem>
                <SelectItem value="homework">Homework</SelectItem>
                <SelectItem value="news">News/Announcement</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {formData.type === 'daily-update' || formData.type === 'homework' ? (
          <div>
            <Label htmlFor="subject">Subject</Label>
            <Select value={formData.subject} onValueChange={(value) => handleInputChange('subject', value)}>
              <SelectTrigger className="bg-secondary/30 border-border/30 focus:bg-secondary/50">
                <SelectValue placeholder="Select subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="accountancy">Accountancy</SelectItem>
                <SelectItem value="economics">Economics</SelectItem>
                <SelectItem value="business-studies">Business Studies</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ) : null}

        <div>
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="Enter a title"
            className="bg-secondary/30 border-border/30 focus:bg-secondary/50"
          />
        </div>

        <div>
          <Label htmlFor="content">Content *</Label>
          <Textarea
            id="content"
            value={formData.content}
            onChange={(e) => handleInputChange('content', e.target.value)}
            placeholder="Enter the details..."
            rows={4}
            className="bg-secondary/30 border-border/30 focus:bg-secondary/50 resize-none"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full bg-gradient-accent hover:opacity-90 transition-all duration-300"
        >
          <Send className="w-4 h-4 mr-2" />
          Submit for Review
        </Button>
      </form>
    </GlassCard>
  );
};

export default SubmitForm;