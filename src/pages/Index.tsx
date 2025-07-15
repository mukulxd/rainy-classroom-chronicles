import RainEffect from "@/components/RainEffect";
import MusicPlayer from "@/components/MusicPlayer";
import Header from "@/components/Header";
import DailyUpdates from "@/components/DailyUpdates";
import Homework from "@/components/Homework";
import News from "@/components/News";
import SubmitForm from "@/components/SubmitForm";
import AdminPanel from "@/components/AdminPanel";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-rain relative overflow-hidden">
      <RainEffect />
      <MusicPlayer />
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <div className="space-y-8">
            <DailyUpdates />
            <SubmitForm />
          </div>
          
          <div className="space-y-8">
            <Homework />
            <News />
          </div>
          
          <div className="lg:col-span-2 xl:col-span-1">
            <AdminPanel />
          </div>
        </div>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
    </div>
  );
};

export default Index;
