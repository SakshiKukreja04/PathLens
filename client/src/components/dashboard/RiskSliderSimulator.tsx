import { useState, useEffect } from "react";
import { Sliders, Clock, BookOpen, Calendar } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { RiskMeter } from "./RiskMeter";

interface SliderConfig {
  id: string;
  label: string;
  icon: React.ReactNode;
  min: number;
  max: number;
  step: number;
  unit: string;
  defaultValue: number;
  riskImpact: number; // negative = reduces risk
}

const sliders: SliderConfig[] = [
  {
    id: "prepTime",
    label: "Prep Time",
    icon: <Clock className="w-4 h-4" />,
    min: 0,
    max: 6,
    step: 1,
    unit: "months",
    defaultValue: 0,
    riskImpact: -8,
  },
  {
    id: "bridgeCourses",
    label: "Bridge Courses",
    icon: <BookOpen className="w-4 h-4" />,
    min: 0,
    max: 3,
    step: 1,
    unit: "courses",
    defaultValue: 0,
    riskImpact: -12,
  },
  {
    id: "enrollmentDelay",
    label: "Enrollment Delay",
    icon: <Calendar className="w-4 h-4" />,
    min: 0,
    max: 12,
    step: 1,
    unit: "months",
    defaultValue: 0,
    riskImpact: 3, // delaying increases risk slightly
  },
];

interface SimulationResult {
  riskScore: number;
  eligibilityChange: number;
  outcomeChange: number;
}

export function RiskSliderSimulator() {
  const baseRisk = 65;
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(sliders.map((s) => [s.id, s.defaultValue]))
  );
  const [result, setResult] = useState<SimulationResult>({
    riskScore: baseRisk,
    eligibilityChange: 0,
    outcomeChange: 0,
  });
  const [animatingRisk, setAnimatingRisk] = useState(baseRisk);

  useEffect(() => {
    // Calculate new risk based on slider values
    let newRisk = baseRisk;
    let eligibilityBoost = 0;
    let outcomeBoost = 0;

    sliders.forEach((slider) => {
      const value = values[slider.id];
      const impact = value * slider.riskImpact;
      newRisk += impact;

      if (slider.id === "prepTime" || slider.id === "bridgeCourses") {
        eligibilityBoost += value * 5;
        outcomeBoost += value * 3;
      }
    });

    newRisk = Math.max(5, Math.min(95, newRisk));

    setResult({
      riskScore: Math.round(newRisk),
      eligibilityChange: Math.min(25, eligibilityBoost),
      outcomeChange: Math.min(15, outcomeBoost),
    });

    // Animate the risk score
    const animationDuration = 500;
    const startValue = animatingRisk;
    const endValue = newRisk;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = startValue + (endValue - startValue) * eased;
      
      setAnimatingRisk(Math.round(currentValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [values]);

  const handleSliderChange = (id: string, newValue: number[]) => {
    setValues((prev) => ({ ...prev, [id]: newValue[0] }));
  };

  const riskReduction = baseRisk - result.riskScore;

  return (
    <div className="glass-card p-5 lg:p-6 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Sliders className="w-5 h-5 text-primary" />
            Risk Slider Simulator
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Adjust to see how choices affect your outcomes
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sliders */}
        <div className="space-y-6">
          {sliders.map((slider) => (
            <div key={slider.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                  {slider.icon}
                  {slider.label}
                </label>
                <span className="text-sm font-mono text-muted-foreground">
                  {values[slider.id]} {slider.unit}
                </span>
              </div>
              <Slider
                value={[values[slider.id]]}
                min={slider.min}
                max={slider.max}
                step={slider.step}
                onValueChange={(val) => handleSliderChange(slider.id, val)}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{slider.min} {slider.unit}</span>
                <span>{slider.max} {slider.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Results */}
        <div className="flex flex-col items-center justify-center">
          <RiskMeter score={animatingRisk} />
          
          {/* Impact Indicators */}
          <div className="mt-4 w-full space-y-2">
            {riskReduction > 0 && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-path-open/10 animate-fade-in">
                <span className="text-sm text-foreground">📉 Risk Reduced</span>
                <span className="text-sm font-bold text-path-open">-{riskReduction}%</span>
              </div>
            )}
            {riskReduction < 0 && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-path-locked/10 animate-fade-in">
                <span className="text-sm text-foreground">📈 Risk Increased</span>
                <span className="text-sm font-bold text-path-locked">+{Math.abs(riskReduction)}%</span>
              </div>
            )}
            {result.eligibilityChange > 0 && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-primary/10 animate-fade-in">
                <span className="text-sm text-foreground">🔓 Eligibility Expanded</span>
                <span className="text-sm font-bold text-primary">+{result.eligibilityChange}%</span>
              </div>
            )}
            {result.outcomeChange > 0 && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-path-info/10 animate-fade-in">
                <span className="text-sm text-foreground">📊 Outcome Improved</span>
                <span className="text-sm font-bold text-path-info">+{result.outcomeChange}%</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center mt-4 pt-4 border-t border-border">
        Explore freely — no recommendations, just possibilities
      </p>
    </div>
  );
}
