import { Trophy, Award, Target, Users, Briefcase, GraduationCap } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import AnimateOnScroll from "./AnimateOnScroll";

const AchievementsSection = () => {
  const achievements = [
    {
      icon: GraduationCap,
      title: "50,000+ Graduates",
      description: "Students successfully completed our programs and launched their careers",
      color: "text-blue-500"
    },
    {
      icon: Briefcase,
      title: "95% Job Placement",
      description: "Graduates find employment within 6 months of program completion",
      color: "text-green-500"
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Winner of 'Best Online Education Platform' for 3 consecutive years",
      color: "text-yellow-500"
    },
    {
      icon: Users,
      title: "Expert Instructors",
      description: "200+ industry professionals and academic experts teaching our courses",
      color: "text-purple-500"
    },
    {
      icon: Target,
      title: "Global Reach",
      description: "Students from 150+ countries have joined our learning community",
      color: "text-red-500"
    },
    {
      icon: Trophy,
      title: "Student Success",
      description: "Our alumni work at top companies like Google, Microsoft, and Amazon",
      color: "text-indigo-500"
    }
  ];

  const stats = [
    { number: "50K+", label: "Students Enrolled" },
    { number: "200+", label: "Expert Courses" },
    { number: "95%", label: "Job Placement Rate" },
    { number: "4.9/5", label: "Average Rating" }
  ];

  return (
    <section id="achievements" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Our Achievements
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're proud of what we've accomplished together with our amazing 
              community of learners and educators.
            </p>
          </div>
        </AnimateOnScroll>

        {/* Stats Grid */}
        <AnimateOnScroll delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </AnimateOnScroll>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <AnimateOnScroll key={index} delay={index * 150}>
                <SpotlightCard className="text-center h-full">
                  <div className="flex flex-col items-center h-full">
                    <div className={`p-4 rounded-full bg-accent/30 mb-6 ${achievement.color}`}>
                      <IconComponent className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{achievement.title}</h3>
                    <p className="text-muted-foreground text-center leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </SpotlightCard>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;