import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Compass,
  Edit,
  GraduationCap,
  BookOpen,
  Calendar,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PathwayMindMap } from "@/components/dashboard/PathwayMindMap";
import { TimelineCard } from "@/components/dashboard/TimelineCard";
import { KeysLocksPanel } from "@/components/dashboard/KeysLocksPanel";
import { PeerOutcomeCard } from "@/components/dashboard/PeerOutcomeCard";
import { RiskSliderSimulator } from "@/components/dashboard/RiskSliderSimulator";
import { JobGrowthCard } from "@/components/dashboard/JobGrowthCard";
import { DecisionSnapshotCard } from "@/components/dashboard/DecisionSnapshotCard";
import { IrreversiblePathAlert } from "@/components/dashboard/IrreversiblePathAlert";
import { ExportPDFButton } from "@/components/dashboard/ExportPDFButton";

const userData = {
  qualification: "12th Standard",
  board: "CBSE",
  subjects: "Science (PCM)",
  gapYears: "1 year",
  status: "Dropped out / Paused",
};

export default function Dashboard() {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <div className="min-h-screen bg-background">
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
              <Button variant="outline" size="sm" asChild>
                <Link to="/input">New Analysis</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/">Home</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Context Header */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                {userData.qualification}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {userData.subjects}
              </span>
              <span className="px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm font-medium">{userData.board}</span>
              <span className="px-3 py-1.5 rounded-full bg-path-conditional/10 text-path-conditional text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Gap: {userData.gapYears}
              </span>
            </div>
            <Button variant="ghost" size="sm" className="gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Irreversible Path Alert */}
        {showAlert && <div className="mb-6"><IrreversiblePathAlert onDismiss={() => setShowAlert(false)} /></div>}

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 animate-fade-in-up">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-foreground">Open–Closed Pathway Map</h2>
                  <p className="text-sm text-muted-foreground mt-1">Interactive visualization of your available paths</p>
                </div>
              </div>
              <PathwayMindMap />
            </div>

            {/* Risk Slider Simulator */}
            <RiskSliderSimulator />

            {/* Metrics Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-path-open" />
                  Academic Eligibility
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "B.Tech", status: "eligible", duration: "4 years" },
                    { name: "B.Sc", status: "eligible", duration: "3 years" },
                    { name: "BBA", status: "conditional", duration: "3 years" },
                    { name: "Medicine", status: "locked", duration: "5.5 years" },
                  ].map((degree) => (
                    <div key={degree.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <span className={cn("w-2 h-2 rounded-full", degree.status === "eligible" ? "bg-path-open" : degree.status === "conditional" ? "bg-path-conditional" : "bg-path-locked opacity-60")} />
                        <span className="font-medium text-sm">{degree.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{degree.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-path-conditional" />
                  Bottlenecks & Risk Zones
                </h3>
                <div className="space-y-3">
                  {[
                    { issue: "Gap year may affect competitive exams", severity: "medium" },
                    { issue: "Age limit approaching for some paths", severity: "high" },
                    { issue: "Entrance exam preparation needed", severity: "low" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                      <span className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0", item.severity === "high" ? "bg-path-locked" : item.severity === "medium" ? "bg-path-conditional" : "bg-path-open")} />
                      <span className="text-sm text-foreground">{item.issue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <TimelineCard />
          </div>

          <div className="space-y-6">
            <KeysLocksPanel />
            <JobGrowthCard />
            <PeerOutcomeCard />

            {/* Risk Reduction Actions */}
            <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-path-open" />
                Reduce Your Risk
              </h3>
              <div className="space-y-3">
                {[
                  { action: "Complete entrance exam registration", impact: -10 },
                  { action: "Prepare backup applications", impact: -8 },
                  { action: "Get gap year certificate", impact: -5 },
                ].map((item, i) => (
                  <label key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors">
                    <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                    <span className="text-sm text-foreground flex-1">{item.action}</span>
                    <span className="text-xs font-medium text-path-open">{item.impact} risk</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decision Snapshot */}
        <div className="mt-8">
          <DecisionSnapshotCard openPaths={7} highRiskPaths={2} closedPaths={3} riskReduction={40} />
        </div>
      </main>
    </div>
  );
}
