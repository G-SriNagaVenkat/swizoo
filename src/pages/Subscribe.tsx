import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import Beams from "@/components/Beams";
import { ThemeToggle } from "@/components/ThemeToggle";

const Subscribe = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Beams />
      
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-6">
        <Link to="/" className="flex items-center space-x-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg text-foreground">EduPlatform</span>
        </Link>
        <ThemeToggle />
      </div>

      {/* Subscribe Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-100px)]">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-foreground">
            SUBSCRIBE
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Subscribe;