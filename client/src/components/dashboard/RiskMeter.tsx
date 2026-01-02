import { cn } from "@/lib/utils";

interface RiskMeterProps {
  score: number; // 0-100
}

export function RiskMeter({ score }: RiskMeterProps) {
  const normalizedScore = Math.max(0, Math.min(100, score));
  const rotation = (normalizedScore / 100) * 180 - 90; // -90 to 90 degrees

  const getRiskLevel = () => {
    if (normalizedScore < 30) return { label: "Low Risk", color: "text-path-open" };
    if (normalizedScore < 60) return { label: "Moderate Risk", color: "text-path-conditional" };
    return { label: "High Risk", color: "text-path-locked" };
  };

  const riskLevel = getRiskLevel();

  return (
    <div className="flex flex-col items-center">
      {/* Gauge */}
      <div className="relative w-48 h-24 overflow-hidden">
        {/* Background arc */}
        <div className="absolute inset-0">
          <svg viewBox="0 0 200 100" className="w-full h-full">
            {/* Background arc */}
            <path
              d="M 10 100 A 90 90 0 0 1 190 100"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="16"
              strokeLinecap="round"
            />
            {/* Colored arc segments */}
            <path
              d="M 10 100 A 90 90 0 0 1 70 20"
              fill="none"
              stroke="hsl(var(--path-open))"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.3"
            />
            <path
              d="M 70 20 A 90 90 0 0 1 130 20"
              fill="none"
              stroke="hsl(var(--path-conditional))"
              strokeWidth="16"
              opacity="0.3"
            />
            <path
              d="M 130 20 A 90 90 0 0 1 190 100"
              fill="none"
              stroke="hsl(var(--path-locked))"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.3"
            />
          </svg>
        </div>

        {/* Needle */}
        <div
          className="absolute bottom-0 left-1/2 origin-bottom transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        >
          <div className="w-1 h-20 bg-foreground rounded-full shadow-lg" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-foreground shadow-lg" />
        </div>
      </div>

      {/* Score display */}
      <div className="text-center mt-4">
        <span className="font-display text-4xl font-bold text-foreground">
          {normalizedScore}
        </span>
        <span className="text-lg text-muted-foreground">/100</span>
      </div>

      {/* Risk level label */}
      <span className={cn("text-sm font-medium mt-1", riskLevel.color)}>
        {riskLevel.label}
      </span>

      {/* Scale labels */}
      <div className="flex justify-between w-full mt-3 text-xs text-muted-foreground">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
    </div>
  );
}
