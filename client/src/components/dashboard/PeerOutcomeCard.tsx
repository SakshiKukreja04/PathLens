import { Users, Check, AlertTriangle, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface OutcomeMetric {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const outcomeMetrics: OutcomeMetric[] = [
  {
    label: "Succeed",
    value: 62,
    icon: <Check className="w-4 h-4" />,
    color: "text-path-open",
    bgColor: "bg-path-open",
  },
  {
    label: "Struggle",
    value: 24,
    icon: <AlertTriangle className="w-4 h-4" />,
    color: "text-path-conditional",
    bgColor: "bg-path-conditional",
  },
  {
    label: "Switch/Drop",
    value: 14,
    icon: <RotateCcw className="w-4 h-4" />,
    color: "text-muted-foreground",
    bgColor: "bg-muted-foreground",
  },
];

export function PeerOutcomeCard() {
  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Users className="w-5 h-5 text-muted-foreground" />
          Peer Outcome Reality Check
        </h3>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              ℹ️
            </button>
          </TooltipTrigger>
          <TooltipContent side="left" className="max-w-xs">
            <p className="text-sm">Based on anonymized cohort outcomes from students with similar profiles.</p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="space-y-4">
        {/* Bar Distribution */}
        <div className="h-4 rounded-full bg-muted overflow-hidden flex">
          {outcomeMetrics.map((metric, i) => (
            <Tooltip key={metric.label}>
              <TooltipTrigger asChild>
                <div
                  className={cn(
                    "h-full transition-all duration-700 ease-out cursor-pointer hover:opacity-80",
                    metric.bgColor,
                    i === 0 && "rounded-l-full",
                    i === outcomeMetrics.length - 1 && "rounded-r-full"
                  )}
                  style={{ 
                    width: `${metric.value}%`,
                    animationDelay: `${i * 0.1}s`
                  }}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p className="font-medium">{metric.value}% {metric.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2">
          {outcomeMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-center p-3 rounded-xl bg-secondary/50 transition-all duration-200 hover:bg-secondary"
            >
              <div className={cn("flex items-center gap-1.5 mb-1", metric.color)}>
                {metric.icon}
                <span className="font-display text-xl font-bold">{metric.value}%</span>
              </div>
              <span className="text-xs text-muted-foreground text-center">{metric.label}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center pt-2 border-t border-border">
          Data reflects students with similar gap duration and academic background
        </p>
      </div>
    </div>
  );
}
