import { useState } from "react";
import { Clock, Zap, Shield, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

const timelines = [
  {
    id: "fastest",
    label: "Fastest",
    icon: Zap,
    duration: "2.5 years",
    description: "Intensive path with maximum commitment",
    color: "text-path-conditional",
    bgColor: "bg-path-conditional/10",
    steps: [
      { label: "Entrance prep", months: 6 },
      { label: "Degree start", months: 24 },
    ],
  },
  {
    id: "balanced",
    label: "Balanced",
    icon: Scale,
    duration: "3.5 years",
    description: "Recommended pace with buffer time",
    color: "text-primary",
    bgColor: "bg-primary/10",
    steps: [
      { label: "Gap clearance", months: 6 },
      { label: "Prep course", months: 12 },
      { label: "Degree", months: 24 },
    ],
  },
  {
    id: "safest",
    label: "Safest",
    icon: Shield,
    duration: "4.5 years",
    description: "Lower risk with backup options",
    color: "text-path-open",
    bgColor: "bg-path-open/10",
    steps: [
      { label: "Foundation", months: 12 },
      { label: "Bridge course", months: 12 },
      { label: "Main degree", months: 30 },
    ],
  },
];

export function TimelineCard() {
  const [selectedTimeline, setSelectedTimeline] = useState("balanced");

  const activeTimeline = timelines.find((t) => t.id === selectedTimeline)!;
  const totalMonths = activeTimeline.steps.reduce((acc, s) => acc + s.months, 0);

  return (
    <div className="glass-card p-5 lg:p-6 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Time & Recovery Timeline
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Choose your preferred pace
          </p>
        </div>
      </div>

      {/* Timeline selector */}
      <div className="flex gap-2 mb-6">
        {timelines.map((timeline) => (
          <button
            key={timeline.id}
            onClick={() => setSelectedTimeline(timeline.id)}
            className={cn(
              "flex-1 p-3 rounded-xl border-2 transition-all duration-200 text-left",
              selectedTimeline === timeline.id
                ? `border-current ${timeline.bgColor} ${timeline.color}`
                : "border-border hover:border-primary/30"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <timeline.icon className={cn("w-4 h-4", timeline.color)} />
              <span className="font-medium text-sm text-foreground">
                {timeline.label}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              {timeline.duration}
            </span>
          </button>
        ))}
      </div>

      {/* Timeline visualization */}
      <div className="relative">
        <p className="text-sm text-muted-foreground mb-4">
          {activeTimeline.description}
        </p>

        {/* Progress bar */}
        <div className="h-3 rounded-full bg-muted overflow-hidden mb-2">
          <div className="h-full flex">
            {activeTimeline.steps.map((step, i) => {
              const width = (step.months / totalMonths) * 100;
              return (
                <div
                  key={i}
                  className={cn(
                    "h-full transition-all duration-500",
                    i === 0
                      ? activeTimeline.bgColor.replace("/10", "")
                      : i === 1
                      ? "bg-primary/60"
                      : "bg-primary/30"
                  )}
                  style={{ width: `${width}%` }}
                />
              );
            })}
          </div>
        </div>

        {/* Step labels */}
        <div className="flex">
          {activeTimeline.steps.map((step, i) => {
            const width = (step.months / totalMonths) * 100;
            return (
              <div key={i} style={{ width: `${width}%` }} className="text-center">
                <span className="text-xs text-muted-foreground">{step.label}</span>
                <div className="text-xs font-medium text-foreground">
                  {step.months}mo
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
