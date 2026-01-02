import { Unlock, Lock, AlertTriangle, ArrowRight, ChevronRight, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface DecisionSnapshotProps {
  openPaths: number;
  highRiskPaths: number;
  closedPaths: number;
  riskReduction?: number;
}

export function DecisionSnapshotCard({
  openPaths = 7,
  highRiskPaths = 2,
  closedPaths = 3,
  riskReduction = 40,
}: DecisionSnapshotProps) {
  const messages = [
    `You have ${openPaths} recoverable paths.`,
    highRiskPaths > 0 ? `Switching now is risky but fixable.` : `Low-risk transition available.`,
    riskReduction > 0 ? `Preparing for 3 months reduces risk by ${riskReduction}%.` : null,
  ].filter(Boolean);

  return (
    <div className="glass-card p-6 animate-fade-in-up bg-gradient-to-r from-secondary/50 to-accent/30" style={{ animationDelay: '0.4s' }}>
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Stats */}
        <div className="flex flex-wrap items-center gap-6 lg:gap-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-path-open/20 flex items-center justify-center">
              <Unlock className="w-6 h-6 text-path-open" />
            </div>
            <div>
              <span className="font-display font-bold text-3xl text-foreground">{openPaths}</span>
              <p className="text-sm text-muted-foreground">Open Paths</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-path-conditional/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-path-conditional" />
            </div>
            <div>
              <span className="font-display font-bold text-3xl text-foreground">{highRiskPaths}</span>
              <p className="text-sm text-muted-foreground">High-Risk</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-path-locked/20 flex items-center justify-center">
              <Lock className="w-6 h-6 text-path-locked" />
            </div>
            <div>
              <span className="font-display font-bold text-3xl text-foreground">{closedPaths}</span>
              <p className="text-sm text-muted-foreground">Closed Paths</p>
            </div>
          </div>

          {riskReduction > 0 && (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="font-display font-bold text-3xl text-path-open">-{riskReduction}%</span>
                <p className="text-sm text-muted-foreground">Potential Risk ↓</p>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="gap-2" asChild>
            <Link to="/compare">
              Compare Scenarios
              <ChevronRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button variant="hero" className="gap-2">
            Explore Safer Route
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Summary Messages */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex flex-wrap gap-3">
          {messages.map((msg, i) => (
            <span
              key={i}
              className={cn(
                "text-sm px-3 py-1.5 rounded-full",
                i === 0 && "bg-path-open/10 text-path-open",
                i === 1 && "bg-path-conditional/10 text-path-conditional",
                i === 2 && "bg-primary/10 text-primary"
              )}
            >
              {msg}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
