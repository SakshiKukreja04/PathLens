import { useEffect, useRef, useState } from "react";
import { FileText, GitBranch, AlertCircle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: FileText,
    title: "Enter your education details",
    description: "Tell us about your current academic status, qualifications, and any gaps in your education.",
    color: "bg-primary",
  },
  {
    icon: GitBranch,
    title: "See open / locked paths",
    description: "Visualize which educational and career paths are accessible, conditional, or closed to you.",
    color: "bg-path-open",
  },
  {
    icon: AlertCircle,
    title: "Explore risk & recovery",
    description: "Understand the risks of each path and discover actionable steps to improve your options.",
    color: "bg-path-conditional",
  },
  {
    icon: CheckCircle,
    title: "Make an informed decision",
    description: "Armed with clarity, choose your path based on facts — not hope or fear.",
    color: "bg-path-info",
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-secondary/30"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to understand your educational landscape
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-border lg:transform lg:-translate-x-1/2" />

          {/* Steps */}
          <div className="space-y-12 lg:space-y-16">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={cn(
                  "relative flex items-start gap-6 lg:gap-12",
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse",
                  "transition-all duration-700",
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                {/* Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div
                    className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center shadow-card",
                      step.color
                    )}
                  >
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  {/* Step number */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-background border-2 border-border flex items-center justify-center">
                    <span className="text-xs font-bold text-foreground">
                      {index + 1}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={cn(
                    "flex-1 pt-2",
                    index % 2 === 0 ? "lg:text-left" : "lg:text-right"
                  )}
                >
                  <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
