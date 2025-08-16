import { Button } from "@/components/ui/button";
import { MapPin, Calendar, DollarSign, ArrowRight, Building } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import AnimateOnScroll from "./AnimateOnScroll";

const InternshipsSection = () => {
  const internships = [
    {
      title: "Frontend Developer Intern",
      company: "TechStart Inc.",
      location: "San Francisco, CA",
      duration: "3 months",
      stipend: "$2,000/month",
      type: "Remote",
      skills: ["React", "TypeScript", "Tailwind CSS"],
      logo: "🚀"
    },
    {
      title: "Data Science Intern",
      company: "AI Innovations",
      location: "New York, NY",
      duration: "4 months",
      stipend: "$2,500/month",
      type: "Hybrid",
      skills: ["Python", "Machine Learning", "SQL"],
      logo: "🔬"
    },
    {
      title: "Mobile App Developer",
      company: "App Dynamics",
      location: "Austin, TX",
      duration: "6 months",
      stipend: "$2,200/month",
      type: "On-site",
      skills: ["React Native", "Flutter", "Firebase"],
      logo: "📱"
    }
  ];

  return (
    <section id="internships" className="py-20 px-4 bg-accent/20">
      <div className="container mx-auto max-w-6xl">
        <AnimateOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Internship Opportunities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Gain real-world experience with our partner companies. 
              Launch your career with hands-on projects and mentorship.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {internships.map((internship, index) => (
            <AnimateOnScroll key={index} delay={index * 200}>
              <SpotlightCard className="h-full">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-3xl">{internship.logo}</div>
                    <div>
                      <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                        {internship.type}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{internship.title}</h3>
                  <p className="text-muted-foreground mb-4 flex items-center gap-2">
                    <Building className="h-4 w-4" />
                    {internship.company}
                  </p>
                  
                  <div className="space-y-3 mb-6 flex-grow">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{internship.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <DollarSign className="h-4 w-4" />
                      <span>{internship.stipend}</span>
                    </div>
                    
                    <div className="pt-2">
                      <p className="text-sm font-medium mb-2">Required Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {internship.skills.map((skill, idx) => (
                          <span 
                            key={idx}
                            className="bg-secondary/50 text-xs px-2 py-1 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </SpotlightCard>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll delay={600}>
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Internships
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default InternshipsSection;