import DateDisplay from "./DateDisplay";
import GlassCard from "./GlassCard";

const Header = () => {
  return (
    <GlassCard className="mb-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent font-display">
            Class 12-C
          </h1>
          <p className="text-lg text-muted-foreground mt-1 font-light">
            Maharishi Vidya Mandir, Mangla, Bilaspur
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <DateDisplay />
        </div>
      </div>
    </GlassCard>
  );
};

export default Header;