import { Briefcase, ArrowUp, GraduationCap, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface JobLevel {
  id: string;
  title: string;
  salary: string;
  accessible: boolean;
  requiresEducation?: string;
}

const jobLevels: JobLevel[] = [
  {
    id: "senior",
    title: "Senior Developer",
    salary: "₹18-25 LPA",
    accessible: false,
    requiresEducation: "B.Tech + 5 years exp",
  },
  {
    id: "mid",
    title: "Software Developer",
    salary: "₹8-15 LPA",
    accessible: false,
    requiresEducation: "B.Tech/B.Sc (CS)",
  },
  {
    id: "junior",
    title: "Junior Developer",
    salary: "₹4-8 LPA",
    accessible: false,
    requiresEducation: "Diploma / Certification",
  },
  {
    id: "entry",
    title: "IT Support / Data Entry",
    salary: "₹2-4 LPA",
    accessible: true,
  },
  {
    id: "current",
    title: "Current Position",
    salary: "Entry-level jobs",
    accessible: true,
  },
];

export function JobGrowthCard() {
  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-muted-foreground" />
          Job Access & Growth Ceiling
        </h3>
        <TrendingUp className="w-4 h-4 text-muted-foreground" />
      </div>

      {/* Vertical Ladder */}
      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-path-locked via-path-conditional to-path-open" />

        <div className="space-y-3">
          {jobLevels.map((level, index) => {
            const isLast = index === jobLevels.length - 1;
            const isAccessible = level.accessible;

            return (
              <div
                key={level.id}
                className={cn(
                  "relative flex items-start gap-4 p-3 rounded-xl transition-all duration-200",
                  isAccessible
                    ? "bg-path-open/5 hover:bg-path-open/10"
                    : "bg-muted/30 hover:bg-muted/50"
                )}
              >
                {/* Node */}
                <div
                  className={cn(
                    "relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200",
                    isAccessible
                      ? "bg-path-open text-path-open-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {isLast ? (
                    <div className="w-3 h-3 rounded-full bg-current" />
                  ) : isAccessible ? (
                    <Briefcase className="w-5 h-5" />
                  ) : (
                    <GraduationCap className="w-5 h-5" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4
                      className={cn(
                        "font-medium text-sm",
                        isAccessible ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {level.title}
                    </h4>
                    <span
                      className={cn(
                        "text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0",
                        isAccessible
                          ? "bg-path-open/20 text-path-open"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {isAccessible ? "Accessible" : "Locked"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{level.salary}</p>
                  {level.requiresEducation && (
                    <div className="flex items-center gap-1 mt-1">
                      <ArrowUp className="w-3 h-3 text-path-conditional" />
                      <span className="text-xs text-path-conditional">
                        Requires: {level.requiresEducation}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4 pt-3 border-t border-border">
        Education expands access — not a requirement for starting
      </p>
    </div>
  );
}
