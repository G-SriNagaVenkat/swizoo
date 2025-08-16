import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, Star, Users, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import AnimateOnScroll from "./AnimateOnScroll";

const HeroSection = () => {
  return (
    <section className="relative pt-32 pb-20 px-4 min-h-screen flex items-center">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <AnimateOnScroll>
            <div className="inline-flex items-center gap-2 bg-accent/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 mb-8">
              <Star className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Trusted by 50,000+ students</span>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Master Your
              <span className="block bg-gradient-to-r from-primary via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Future Today
              </span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll delay={400}>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Unlock your potential with our comprehensive courses, hands-on internships, 
              and industry-recognized certifications. Join thousands of students building 
              successful careers in technology.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button size="lg" className="text-lg px-8 py-3 h-auto" asChild>
                <Link to="/signup">
                  Start Learning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-3 h-auto">
                <PlayCircle className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={800}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">50,000+</h3>
                <p className="text-muted-foreground">Active Students</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">200+</h3>
                <p className="text-muted-foreground">Expert Courses</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-2">4.9/5</h3>
                <p className="text-muted-foreground">Student Rating</p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;