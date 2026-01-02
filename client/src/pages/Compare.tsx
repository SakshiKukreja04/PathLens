import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Compass,
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Clock,
  Users,
  Briefcase,
  Lock,
  Unlock,
  AlertTriangle,
  GraduationCap,
  RotateCcw,
  Pause,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ExportPDFButton } from "@/components/dashboard/ExportPDFButton";

interface Scenario {
  id: string;
  title: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  description: string;
  eligibleDegrees: string[];
  timeEffort: string;
  riskLevel: number;
  peerSuccess: number;
  jobsAccessible: string[];
  closedPaths: string[];
}

const scenarios: Scenario[] = [
  {
    id: "continue",
    title: "Continue Current Path",
    icon: <TrendingUp className="w-5 h-5" />,
    color: "text-path-open",
    bgColor: "bg-path-open/10",
    description: "Proceed with re-entry to mainstream education",
    eligibleDegrees: ["B.Tech", "B.Sc", "BBA", "B.Com"],
    timeEffort: "3-4 years",
    riskLevel: 45,
    peerSuccess: 68,
    jobsAccessible: ["Software Developer", "Data Analyst", "Business Analyst"],
    closedPaths: ["Medicine", "IIT Direct Entry"],
  },
  {
    id: "switch",
    title: "Switch Path",
    icon: <RotateCcw className="w-5 h-5" />,
    color: "text-path-conditional",
    bgColor: "bg-path-conditional/10",
    description: "Change to a different field entirely",
    eligibleDegrees: ["Design", "Arts", "Law (LLB)", "Hotel Management"],
    timeEffort: "4-5 years",
    riskLevel: 65,
    peerSuccess: 52,
    jobsAccessible: ["Designer", "Lawyer", "Hospitality Manager"],
    closedPaths: ["Engineering", "Medicine", "Research"],
  },
  {
    id: "delay",
    title: "Delay + Prepare",
    icon: <Pause className="w-5 h-5" />,
    color: "text-primary",
    bgColor: "bg-primary/10",
    description: "Take time to prepare before re-entering",
    eligibleDegrees: ["B.Tech", "B.Sc", "BBA", "B.Com", "Law", "Design"],
    timeEffort: "4-5 years (inc. prep)",
    riskLevel: 35,
    peerSuccess: 78,
    jobsAccessible: ["All previous options + competitive exam paths"],
    closedPaths: ["Medicine (age limit)"],
  },
  {
    id: "recovery",
    title: "Dropout Recovery",
    icon: <BookOpen className="w-5 h-5" />,
    color: "text-path-info",
    bgColor: "bg-path-info/10",
    description: "Skill-first approach with certifications",
    eligibleDegrees: ["Diploma", "Distance Ed", "Certifications"],
    timeEffort: "1-3 years",
    riskLevel: 25,
    peerSuccess: 72,
    jobsAccessible: ["IT Support", "Junior Developer", "Digital Marketing"],
    closedPaths: ["Traditional degrees initially", "Government jobs"],
  },
];

const universalOptions = [
  "Professional Certifications (IT, Digital Marketing, etc.)",
  "Online Learning Platforms (Coursera, Udemy, etc.)",
  "Skill Development Programs",
  "Apprenticeship Programs",
  "Freelance/Gig Economy Entry Points",
];

export default function Compare() {
  const [selectedScenarios, setSelectedScenarios] = useState<string[]>(["continue", "delay"]);

  const toggleScenario = (id: string) => {
    setSelectedScenarios((prev) => {
      if (prev.includes(id)) {
        return prev.filter((s) => s !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const activeScenarios = scenarios.filter((s) => selectedScenarios.includes(s.id));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Compass className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">PathLens</span>
            </Link>

            <div className="flex items-center gap-3">
              <ExportPDFButton />
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="font-display text-3xl font-bold text-foreground">Compare Paths</h1>
          <p className="text-muted-foreground mt-2">
            Select up to 3 scenarios to compare side-by-side
          </p>
        </div>

        {/* Scenario Selector */}
        <div className="flex flex-wrap gap-3 mb-8 animate-fade-in-up">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => toggleScenario(scenario.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200",
                selectedScenarios.includes(scenario.id)
                  ? `${scenario.bgColor} ${scenario.color} border-current`
                  : "border-border hover:border-primary/30 text-muted-foreground"
              )}
            >
              {scenario.icon}
              <span className="font-medium text-sm">{scenario.title}</span>
            </button>
          ))}
        </div>

        {/* Comparison Grid */}
        <div
          className={cn(
            "grid gap-6 mb-8",
            activeScenarios.length === 1 && "lg:grid-cols-1",
            activeScenarios.length === 2 && "lg:grid-cols-2",
            activeScenarios.length >= 3 && "lg:grid-cols-3"
          )}
        >
          {activeScenarios.map((scenario, index) => (
            <div
              key={scenario.id}
              className="glass-card p-5 lg:p-6 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className={cn("flex items-center gap-3 mb-4 pb-4 border-b border-border", scenario.color)}>
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", scenario.bgColor)}>
                  {scenario.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{scenario.title}</h3>
                  <p className="text-xs text-muted-foreground">{scenario.description}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="space-y-4">
                {/* Eligible Degrees */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Eligible Degrees
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {scenario.eligibleDegrees.map((degree) => (
                      <span
                        key={degree}
                        className="px-2 py-1 rounded-lg bg-path-open/10 text-path-open text-xs font-medium"
                      >
                        {degree}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Time & Effort */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    Time & Effort
                  </div>
                  <span className="text-sm font-medium text-foreground">{scenario.timeEffort}</span>
                </div>

                {/* Risk Level */}
                <div className="p-3 rounded-xl bg-secondary/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-sm text-foreground">
                      <AlertTriangle className="w-4 h-4 text-muted-foreground" />
                      Risk Level
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        scenario.riskLevel < 40
                          ? "text-path-open"
                          : scenario.riskLevel < 60
                          ? "text-path-conditional"
                          : "text-path-locked"
                      )}
                    >
                      {scenario.riskLevel}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        scenario.riskLevel < 40
                          ? "bg-path-open"
                          : scenario.riskLevel < 60
                          ? "bg-path-conditional"
                          : "bg-path-locked"
                      )}
                      style={{ width: `${scenario.riskLevel}%` }}
                    />
                  </div>
                </div>

                {/* Peer Success */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    Peer Success Rate
                  </div>
                  <span className="text-sm font-medium text-path-open">{scenario.peerSuccess}%</span>
                </div>

                {/* Jobs Accessible */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    Jobs Accessible
                  </div>
                  <div className="space-y-1">
                    {scenario.jobsAccessible.map((job) => (
                      <div key={job} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Unlock className="w-3 h-3 text-path-open" />
                        {job}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Closed Paths */}
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
                    <Lock className="w-4 h-4 text-path-locked" />
                    Closed Paths
                  </div>
                  <div className="space-y-1">
                    {scenario.closedPaths.map((path) => (
                      <div
                        key={path}
                        className="flex items-center gap-2 text-sm text-muted-foreground opacity-60"
                      >
                        <Lock className="w-3 h-3 text-path-locked" />
                        {path}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Universal Options Section */}
        <div className="glass-card p-5 lg:p-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
              <Unlock className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Options You Can Explore Regardless of Path</h3>
              <p className="text-sm text-muted-foreground">
                Based purely on your current qualification level
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {universalOptions.map((option) => (
              <div
                key={option}
                className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-sm text-foreground">{option}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4 pt-4 border-t border-border">
            Skill-first and recovery routes available at any point — education is leverage, not a prerequisite
          </p>
        </div>
      </main>
    </div>
  );
}
