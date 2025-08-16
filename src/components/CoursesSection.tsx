import { Button } from "@/components/ui/button";
import { Clock, Users, Star, ArrowRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import AnimateOnScroll from "./AnimateOnScroll";

const CoursesSection = () => {
  const courses = [
    {
      title: "Full Stack Web Development",
      description: "Master modern web development with React, Node.js, and MongoDB. Build real-world applications.",
      duration: "12 weeks",
      students: "15,420",
      rating: "4.9",
      image: "💻",
      price: "$299",
      level: "Beginner to Advanced"
    },
    {
      title: "Data Science & AI",
      description: "Learn Python, machine learning, and AI fundamentals. Work with real datasets and build ML models.",
      duration: "16 weeks",
      students: "8,930",
      rating: "4.8",
      image: "🤖",
      price: "$399",
      level: "Intermediate"
    },
    {
      title: "Mobile App Development",
      description: "Build cross-platform mobile apps with React Native and Flutter. Deploy to app stores.",
      duration: "10 weeks",
      students: "12,650",
      rating: "4.9",
      image: "📱",
      price: "$249",
      level: "Beginner"
    }
  ];

  return (
    <section id="courses" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Popular Courses
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our most popular courses designed by industry experts. 
              Start your journey to success today.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <AnimateOnScroll key={index} delay={index * 200}>
              <SpotlightCard className="h-full">
                <div className="flex flex-col h-full">
                  <div className="text-4xl mb-4">{course.image}</div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                      {course.level}
                    </span>
                    <span className="text-sm text-muted-foreground">{course.duration}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-grow">{course.description}</p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students} students</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">{course.price}</span>
                      <Button size="sm">
                        Enroll Now
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={600}>
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default CoursesSection;