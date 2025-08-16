import Beams from "@/components/Beams";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CoursesSection from "@/components/CoursesSection";
import InternshipsSection from "@/components/InternshipsSection";
import AchievementsSection from "@/components/AchievementsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Beams />
      <Navbar />
      <main>
        <HeroSection />
        <CoursesSection />
        <InternshipsSection />
        <AchievementsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
