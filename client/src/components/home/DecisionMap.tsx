import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "center" | "open" | "conditional" | "locked";
  delay: number;
}

const nodes: Node[] = [
  { id: "center", label: "You", x: 50, y: 50, type: "center", delay: 0 },
  { id: "degree1", label: "B.Tech", x: 20, y: 25, type: "open", delay: 0.3 },
  { id: "degree2", label: "B.Sc", x: 35, y: 15, type: "open", delay: 0.4 },
  { id: "degree3", label: "BBA", x: 65, y: 15, type: "conditional", delay: 0.5 },
  { id: "degree4", label: "B.Com", x: 80, y: 25, type: "open", delay: 0.6 },
  { id: "job1", label: "Tech Jobs", x: 15, y: 50, type: "open", delay: 0.7 },
  { id: "job2", label: "Research", x: 85, y: 50, type: "conditional", delay: 0.8 },
  { id: "switch1", label: "Arts", x: 20, y: 75, type: "locked", delay: 0.9 },
  { id: "switch2", label: "Medicine", x: 35, y: 85, type: "locked", delay: 1.0 },
  { id: "switch3", label: "Law", x: 65, y: 85, type: "conditional", delay: 1.1 },
  { id: "switch4", label: "Diploma", x: 80, y: 75, type: "open", delay: 1.2 },
];

const connections = [
  { from: "center", to: "degree1" },
  { from: "center", to: "degree2" },
  { from: "center", to: "degree3" },
  { from: "center", to: "degree4" },
  { from: "center", to: "job1" },
  { from: "center", to: "job2" },
  { from: "center", to: "switch1" },
  { from: "center", to: "switch2" },
  { from: "center", to: "switch3" },
  { from: "center", to: "switch4" },
];

export function DecisionMap() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const getNodeColor = (type: Node["type"]) => {
    switch (type) {
      case "center":
        return "bg-primary";
      case "open":
        return "bg-path-open";
      case "conditional":
        return "bg-path-conditional";
      case "locked":
        return "bg-path-locked opacity-60";
    }
  };

  const getLineColor = (toNode: Node) => {
    switch (toNode.type) {
      case "open":
        return "stroke-path-open";
      case "conditional":
        return "stroke-path-conditional";
      case "locked":
        return "stroke-path-locked opacity-40";
      default:
        return "stroke-primary";
    }
  };

  return (
    <div className="relative w-full h-[400px] lg:h-[500px]">
      {/* SVG for connections */}
      <svg className="absolute inset-0 w-full h-full">
        {connections.map((conn) => {
          const fromNode = nodes.find((n) => n.id === conn.from);
          const toNode = nodes.find((n) => n.id === conn.to);
          if (!fromNode || !toNode) return null;

          return (
            <line
              key={`${conn.from}-${conn.to}`}
              x1={`${fromNode.x}%`}
              y1={`${fromNode.y}%`}
              x2={`${toNode.x}%`}
              y2={`${toNode.y}%`}
              className={cn(
                "transition-all duration-500",
                getLineColor(toNode),
                isVisible ? "opacity-100" : "opacity-0"
              )}
              strokeWidth="2"
              strokeDasharray={toNode.type === "locked" ? "5,5" : "0"}
              style={{
                transitionDelay: `${toNode.delay + 0.2}s`,
              }}
            />
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node) => (
        <div
          key={node.id}
          className={cn(
            "absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 cursor-pointer",
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
          )}
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            transitionDelay: `${node.delay}s`,
          }}
          onMouseEnter={() => setHoveredNode(node.id)}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <div
            className={cn(
              "relative flex items-center justify-center rounded-full transition-all duration-300",
              node.type === "center" ? "w-20 h-20" : "w-14 h-14",
              getNodeColor(node.type),
              hoveredNode === node.id && "scale-110",
              node.type === "center" && "node-glow"
            )}
          >
            <span
              className={cn(
                "text-xs font-semibold text-center px-1",
                node.type === "center"
                  ? "text-primary-foreground"
                  : node.type === "locked"
                  ? "text-path-locked-foreground"
                  : node.type === "conditional"
                  ? "text-path-conditional-foreground"
                  : "text-path-open-foreground"
              )}
            >
              {node.label}
            </span>
          </div>

          {/* Tooltip */}
          {hoveredNode === node.id && node.type !== "center" && (
            <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 glass-card px-3 py-2 text-xs whitespace-nowrap animate-fade-in z-10">
              {node.type === "open" && "Path is open"}
              {node.type === "conditional" && "Conditional entry"}
              {node.type === "locked" && "Currently locked"}
            </div>
          )}
        </div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-path-open" />
          Open
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-path-conditional" />
          Conditional
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-path-locked opacity-60" />
          Locked
        </div>
      </div>
    </div>
  );
}
