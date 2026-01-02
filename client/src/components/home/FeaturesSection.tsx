import { DoorOpen, AlertTriangle, GitFork, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: DoorOpen,
    title: "See Open & Closed Doors",
    description: "Visual decision graph showing which paths remain accessible based on your current education status.",
    color: "text-path-open",
    bgColor: "bg-path-open/10",
  },
  {
    icon: AlertTriangle,
    title: "Understand Risk Before You Switch",
    description: "Risk meters and key indicators help you understand what you're trading off before making a change.",
    color: "text-path-conditional",
    bgColor: "bg-path-conditional/10",
  },
  {
    icon: GitFork,
    title: "Recover After Dropout",
    description: "Clear timelines and step-by-step recovery ladders show how to get back on track.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Users,
    title: "No Motivation. Just Reality.",
    description: "See what peers in similar situations actually achieved — honest data, not inspirational stories.",
    color: "text-muted-foreground",
    bgColor: "bg-muted",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Make decisions with clarity
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            PathLens doesn't tell you what to do. It shows you what's possible — and what's not.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "glass-card p-6 lg:p-8 card-hover opacity-0 animate-fade-in-up",
              )}
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-5", feature.bgColor)}>
                <feature.icon className={cn("w-6 h-6", feature.color)} />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
