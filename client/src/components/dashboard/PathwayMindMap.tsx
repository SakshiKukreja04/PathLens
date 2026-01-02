import { useState } from "react";
import { cn } from "@/lib/utils";
import { GraduationCap, RotateCcw, Shuffle, Briefcase, Lock } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PathNode {
  id: string;
  label: string;
  category: "Degree" | "Re-entry" | "Switch" | "Job" | "Locked" | "Center";
  x: number;
  y: number;
  status: "open" | "conditional" | "locked";
  description: string;
  reason?: string;
}

const pathNodes: PathNode[] = [
  { id: "center", label: "Current State", category: "Center", x: 50, y: 50, status: "open", description: "Your starting point" },
  
  // 🎓 Degree Paths
  { id: "btech", label: "B.Tech", category: "Degree", x: 18, y: 18, status: "open", description: "4-year engineering degree. Fully eligible based on your science background." },
  { id: "bsc", label: "B.Sc", category: "Degree", x: 38, y: 12, status: "open", description: "3-year science degree. Direct admission available." },
  { id: "bba", label: "BBA", category: "Degree", x: 62, y: 12, status: "conditional", description: "3-year business degree.", reason: "May require bridge course due to science stream background" },
  { id: "bcom", label: "B.Com", category: "Degree", x: 82, y: 18, status: "open", description: "3-year commerce degree. Open to all streams." },
  
  // 🔁 Re-entry Paths
  { id: "diploma", label: "Diploma", category: "Re-entry", x: 12, y: 42, status: "open", description: "2-year technical diploma. Good recovery option after gap." },
  { id: "distance", label: "Distance Ed", category: "Re-entry", x: 88, y: 42, status: "open", description: "Flexible degree option. Works well with gap years." },
  { id: "parttime", label: "Part-Time", category: "Re-entry", x: 12, y: 58, status: "open", description: "Evening/weekend classes. Balance with work." },
  
  // 🔀 Switch Paths
  { id: "arts", label: "Arts/Humanities", category: "Switch", x: 88, y: 58, status: "conditional", description: "Liberal arts education.", reason: "Requires additional entrance preparation" },
  { id: "law", label: "Law (LLB)", category: "Switch", x: 25, y: 82, status: "conditional", description: "5-year integrated program.", reason: "CLAT entrance exam required" },
  { id: "design", label: "Design", category: "Switch", x: 50, y: 88, status: "open", description: "Portfolio-based admission available for creative fields." },
  
  // 💼 Job Paths
  { id: "techcert", label: "Tech Certs", category: "Job", x: 75, y: 82, status: "open", description: "IT certifications lead to entry-level tech jobs." },
  
  // 🔒 Locked Paths
  { id: "medicine", label: "Medicine", category: "Locked", x: 30, y: 72, status: "locked", description: "MBBS/Medical degree.", reason: "Age limit exceeded for NEET eligibility" },
  { id: "govt", label: "Govt Services", category: "Locked", x: 70, y: 72, status: "locked", description: "Government job positions.", reason: "Requires completed graduation" },
];

const connections = pathNodes
  .filter((n) => n.id !== "center")
  .map((n) => ({ from: "center", to: n.id }));

const categoryIcons: Record<string, React.ReactNode> = {
  Degree: <GraduationCap className="w-3 h-3" />,
  "Re-entry": <RotateCcw className="w-3 h-3" />,
  Switch: <Shuffle className="w-3 h-3" />,
  Job: <Briefcase className="w-3 h-3" />,
  Locked: <Lock className="w-3 h-3" />,
};

const categoryColors: Record<string, string> = {
  Degree: "bg-primary/80",
  "Re-entry": "bg-path-info/80",
  Switch: "bg-path-conditional/80",
  Job: "bg-path-open/80",
  Locked: "bg-path-locked/60",
};

export function PathwayMindMap() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const getNodeColors = (status: PathNode["status"]) => {
    switch (status) {
      case "open":
        return {
          bg: "bg-path-open",
          text: "text-path-open-foreground",
          border: "border-path-open",
          stroke: "stroke-path-open",
        };
      case "conditional":
        return {
          bg: "bg-path-conditional",
          text: "text-path-conditional-foreground",
          border: "border-path-conditional",
          stroke: "stroke-path-conditional",
        };
      case "locked":
        return {
          bg: "bg-path-locked opacity-50",
          text: "text-path-locked-foreground",
          border: "border-path-locked",
          stroke: "stroke-path-locked opacity-40",
        };
    }
  };

  const selectedNodeData = pathNodes.find((n) => n.id === selectedNode);

  return (
    <div className="relative">
      <div className="relative w-full h-[400px] lg:h-[480px]">
        {/* SVG Connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          {connections.map((conn) => {
            const fromNode = pathNodes.find((n) => n.id === conn.from);
            const toNode = pathNodes.find((n) => n.id === conn.to);
            if (!fromNode || !toNode) return null;
            const colors = getNodeColors(toNode.status);
            const isActive = hoveredNode === toNode.id || selectedNode === toNode.id;

            return (
              <line
                key={`${conn.from}-${conn.to}`}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                className={cn(
                  "transition-all duration-300",
                  colors.stroke,
                  isActive ? "stroke-[3px]" : "stroke-[1.5px]"
                )}
                strokeDasharray={toNode.status === "locked" ? "6,4" : "0"}
                filter={isActive ? "url(#glow)" : undefined}
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {pathNodes.map((node) => {
          const colors = getNodeColors(node.status);
          const isCenter = node.id === "center";
          const isActive = hoveredNode === node.id || selectedNode === node.id;
          const isLocked = node.status === "locked";

          return (
            <Tooltip key={node.id}>
              <TooltipTrigger asChild>
                <button
                  className={cn(
                    "absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-10",
                    isActive && !isCenter && "scale-110 z-20",
                    isLocked && "opacity-60"
                  )}
                  style={{ 
                    left: `${node.x}%`, 
                    top: `${node.y}%`,
                    filter: isLocked ? "blur(0.5px)" : undefined
                  }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setSelectedNode(node.id === selectedNode ? null : node.id)}
                >
                  <div
                    className={cn(
                      "flex flex-col items-center justify-center rounded-full transition-all duration-300 shadow-card",
                      isCenter ? "w-20 h-20 lg:w-24 lg:h-24" : "w-14 h-14 lg:w-16 lg:h-16",
                      colors.bg,
                      isCenter && "node-glow bg-primary",
                      isActive && "ring-2 ring-offset-2 ring-offset-background",
                      isActive && node.status === "open" && "ring-path-open",
                      isActive && node.status === "conditional" && "ring-path-conditional",
                      isActive && node.status === "locked" && "ring-path-locked"
                    )}
                  >
                    {isLocked && (
                      <Lock className="w-3 h-3 text-path-locked-foreground mb-0.5" />
                    )}
                    <span
                      className={cn(
                        "text-xs lg:text-sm font-semibold text-center px-1 leading-tight",
                        isCenter ? "text-primary-foreground" : colors.text
                      )}
                    >
                      {node.label}
                    </span>
                  </div>
                </button>
              </TooltipTrigger>
              {!isCenter && (
                <TooltipContent 
                  side="top" 
                  className={cn(
                    "max-w-xs text-sm",
                    isLocked && "border-path-locked/30"
                  )}
                >
                  <div className="space-y-1">
                    <p className="font-medium">{node.label}</p>
                    <p className="text-muted-foreground text-xs">{node.description}</p>
                    {node.reason && (
                      <p className={cn(
                        "text-xs font-medium",
                        isLocked ? "text-path-locked" : "text-path-conditional"
                      )}>
                        {isLocked ? "🔒 " : "⚠️ "}{node.reason}
                      </p>
                    )}
                  </div>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}

        {/* Category Legend */}
        <div className="absolute bottom-0 left-0 flex flex-wrap gap-3 text-xs text-muted-foreground">
          {[
            { label: "🎓 Degree", color: "bg-primary" },
            { label: "🔁 Re-entry", color: "bg-path-info" },
            { label: "🔀 Switch", color: "bg-path-conditional" },
            { label: "💼 Job", color: "bg-path-open" },
            { label: "🔒 Locked", color: "bg-path-locked opacity-50" },
          ].map((cat) => (
            <div key={cat.label} className="flex items-center gap-1.5">
              <span className={cn("w-2.5 h-2.5 rounded-full", cat.color)} />
              {cat.label}
            </div>
          ))}
        </div>

        {/* Status Legend */}
        <div className="absolute bottom-0 right-0 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span className="w-6 h-0.5 bg-path-open rounded" />
            Open
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-6 h-0.5 bg-path-conditional rounded" />
            Conditional
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-6 h-0.5 bg-path-locked opacity-50 rounded border-dashed" style={{ borderTopStyle: 'dashed', borderTopWidth: '2px' }} />
            Locked
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selectedNodeData && selectedNodeData.id !== "center" && (
        <div className="mt-4 p-4 rounded-xl bg-secondary/50 border border-border animate-fade-in">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={cn(
                    "w-2 h-2 rounded-full",
                    selectedNodeData.status === "open"
                      ? "bg-path-open"
                      : selectedNodeData.status === "conditional"
                      ? "bg-path-conditional"
                      : "bg-path-locked opacity-50"
                  )}
                />
                <h4 className="font-semibold text-foreground">{selectedNodeData.label}</h4>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-xs font-medium",
                  categoryColors[selectedNodeData.category],
                  "text-white"
                )}>
                  {selectedNodeData.category}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{selectedNodeData.description}</p>
              {selectedNodeData.reason && (
                <p className={cn(
                  "text-sm mt-2 font-medium",
                  selectedNodeData.status === "locked" ? "text-path-locked" : "text-path-conditional"
                )}>
                  {selectedNodeData.status === "locked" ? "🔒 " : "⚠️ "}{selectedNodeData.reason}
                </p>
              )}
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-muted-foreground hover:text-foreground text-sm"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
