import { useState } from "react";
import { AlertTriangle, Lock, X, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClosingPath {
  name: string;
  reason: string;
}

interface IrreversiblePathAlertProps {
  selectedPath?: string;
  closingPaths?: ClosingPath[];
  onDismiss?: () => void;
}

const defaultClosingPaths: ClosingPath[] = [
  { name: "Medicine (MBBS)", reason: "NEET age eligibility window closes permanently" },
  { name: "IIT/NIT Direct Entry", reason: "JEE age limit will be exceeded" },
  { name: "Govt. Bank Jobs (PO)", reason: "Age relaxation period ends" },
];

export function IrreversiblePathAlert({
  selectedPath = "B.Tech via Private University",
  closingPaths = defaultClosingPaths,
  onDismiss,
}: IrreversiblePathAlertProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="glass-card border-path-conditional/30 bg-path-conditional/5 p-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-path-conditional/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-path-conditional" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              Irreversible Changes Warning
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              If you proceed with <span className="font-medium text-foreground">{selectedPath}</span>, some doors will close permanently.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {onDismiss && (
            <button
              onClick={() => {
                setIsDismissed(true);
                onDismiss();
              }}
              className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-2 animate-fade-in">
          {closingPaths.map((path, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-xl bg-path-conditional/10 border border-path-conditional/20"
            >
              <Lock className="w-4 h-4 text-path-conditional mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm text-foreground">{path.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{path.reason}</p>
              </div>
            </div>
          ))}

          <p className="text-xs text-muted-foreground pt-2 text-center">
            Once chosen, these doors close — this is informational, not a recommendation
          </p>
        </div>
      )}
    </div>
  );
}
