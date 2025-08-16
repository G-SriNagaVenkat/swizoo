import { useEffect, useRef, ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  animationType?: "fade-up" | "fade-in" | "scale";
  delay?: number;
}

const AnimateOnScroll = ({ 
  children, 
  className = "",
  animationType = "fade-up",
  delay = 0
}: AnimateOnScrollProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove("reveal-pending");
              entry.target.classList.add("reveal-up-animate");
            }, delay);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [delay]);

  return (
    <div 
      ref={ref} 
      className={`reveal-pending ${className}`}
    >
      {children}
    </div>
  );
};

export default AnimateOnScroll;