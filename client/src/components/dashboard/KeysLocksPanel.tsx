import { Key, Lock, Unlock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const keyItems = [
  {
    id: 1,
    label: "Science stream completion",
    status: "unlocked",
    description: "Opens engineering and science degrees",
  },
  {
    id: 2,
    label: "Entrance exam eligibility",
    status: "conditional",
    description: "Gap year certificate required",
  },
  {
    id: 3,
    label: "Age eligibility (medical)",
    status: "locked",
    description: "NEET age limit exceeded",
  },
  {
    id: 4,
    label: "Distance education access",
    status: "unlocked",
    description: "Flexible degree options available",
  },
  {
    id: 5,
    label: "Professional certifications",
    status: "unlocked",
    description: "No prior degree required",
  },
];

export function KeysLocksPanel() {
  return (
    <div className="glass-card p-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
      <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
        <Key className="w-5 h-5 text-path-info" />
        Keys & Locks
      </h3>

      <div className="space-y-3">
        {keyItems.map((item) => (
          <div
            key={item.id}
            className={cn(
              "group relative p-3 rounded-lg transition-all duration-200",
              item.status === "unlocked"
                ? "bg-path-open/5 hover:bg-path-open/10"
                : item.status === "conditional"
                ? "bg-path-conditional/5 hover:bg-path-conditional/10"
                : "bg-path-locked/5 hover:bg-path-locked/10"
            )}
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110",
                  item.status === "unlocked"
                    ? "bg-path-open/20 text-path-open"
                    : item.status === "conditional"
                    ? "bg-path-conditional/20 text-path-conditional"
                    : "bg-path-locked/20 text-path-locked"
                )}
              >
                {item.status === "unlocked" ? (
                  <Unlock className="w-4 h-4" />
                ) : item.status === "conditional" ? (
                  <AlertCircle className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-foreground truncate">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.description}
                </p>
              </div>

              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0",
                  item.status === "unlocked"
                    ? "bg-path-open/20 text-path-open"
                    : item.status === "conditional"
                    ? "bg-path-conditional/20 text-path-conditional"
                    : "bg-path-locked/20 text-path-locked"
                )}
              >
                {item.status === "unlocked"
                  ? "Open"
                  : item.status === "conditional"
                  ? "Conditional"
                  : "Locked"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-border flex justify-between text-sm">
        <div className="flex items-center gap-2 text-path-open">
          <span className="w-2 h-2 rounded-full bg-path-open" />
          <span>3 Open</span>
        </div>
        <div className="flex items-center gap-2 text-path-conditional">
          <span className="w-2 h-2 rounded-full bg-path-conditional" />
          <span>1 Conditional</span>
        </div>
        <div className="flex items-center gap-2 text-path-locked">
          <span className="w-2 h-2 rounded-full bg-path-locked" />
          <span>1 Locked</span>
        </div>
      </div>
    </div>
  );
}
