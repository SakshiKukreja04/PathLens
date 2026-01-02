import { useState } from "react";
import { FileDown, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface ExportPDFButtonProps {
  className?: string;
}

export function ExportPDFButton({ className }: ExportPDFButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      // Dynamically import jspdf to avoid loading it upfront
      const { default: jsPDF } = await import("jspdf");
      
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      let y = 20;

      // Title
      doc.setFontSize(24);
      doc.setFont("helvetica", "bold");
      doc.text("PathLens Decision Report", pageWidth / 2, y, { align: "center" });
      y += 15;

      // Subtitle
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100);
      doc.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, y, { align: "center" });
      y += 20;

      // Section: Current Education State
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(0);
      doc.text("Current Education State", 20, y);
      y += 10;

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const educationState = [
        "Qualification: 12th Standard",
        "Board: CBSE",
        "Subjects: Science (PCM)",
        "Status: Dropped out / Paused",
        "Gap: 1 year",
      ];
      educationState.forEach((line) => {
        doc.text(`• ${line}`, 25, y);
        y += 7;
      });
      y += 10;

      // Section: Open Paths
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Open Paths (7)", 20, y);
      y += 10;

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const openPaths = ["B.Tech", "B.Sc", "B.Com", "Diploma", "Distance Ed", "Part-Time", "Design"];
      openPaths.forEach((path) => {
        doc.setTextColor(34, 139, 34);
        doc.text(`✓ ${path}`, 25, y);
        y += 7;
      });
      doc.setTextColor(0);
      y += 10;

      // Section: Conditional Paths
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Conditional Paths (3)", 20, y);
      y += 10;

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const conditionalPaths = [
        { name: "BBA", reason: "Bridge course may be required" },
        { name: "Arts/Humanities", reason: "Entrance preparation needed" },
        { name: "Law (LLB)", reason: "CLAT exam required" },
      ];
      conditionalPaths.forEach((path) => {
        doc.setTextColor(218, 165, 32);
        doc.text(`⚠ ${path.name}`, 25, y);
        doc.setTextColor(100);
        doc.setFontSize(9);
        doc.text(`   ${path.reason}`, 25, y + 5);
        doc.setFontSize(11);
        y += 12;
      });
      doc.setTextColor(0);
      y += 5;

      // Section: Locked Paths
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Locked Paths (2)", 20, y);
      y += 10;

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const lockedPaths = [
        { name: "Medicine (MBBS)", reason: "NEET age limit exceeded" },
        { name: "Govt Services", reason: "Requires graduation" },
      ];
      lockedPaths.forEach((path) => {
        doc.setTextColor(178, 34, 34);
        doc.text(`✗ ${path.name}`, 25, y);
        doc.setTextColor(100);
        doc.setFontSize(9);
        doc.text(`   ${path.reason}`, 25, y + 5);
        doc.setFontSize(11);
        y += 12;
      });
      doc.setTextColor(0);
      y += 10;

      // Section: Risk Assessment
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Risk Assessment", 20, y);
      y += 10;

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      doc.text("• Current Risk Level: 65/100 (Moderate)", 25, y);
      y += 7;
      doc.text("• 3 months preparation could reduce risk by 40%", 25, y);
      y += 7;
      doc.text("• Bridge courses unlock 2 additional paths", 25, y);
      y += 15;

      // Section: Recommended Actions
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Next Steps (Not Prescriptive)", 20, y);
      y += 10;

      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      const actions = [
        "Complete entrance exam registration",
        "Prepare backup applications",
        "Get gap year certificate",
      ];
      actions.forEach((action) => {
        doc.text(`□ ${action}`, 25, y);
        y += 7;
      });

      // Footer
      y = doc.internal.pageSize.getHeight() - 20;
      doc.setFontSize(9);
      doc.setTextColor(150);
      doc.text("PathLens — See what doors stay open before you choose", pageWidth / 2, y, { align: "center" });

      // Save the PDF
      doc.save("PathLens-Decision-Report.pdf");

      setIsComplete(true);
      toast({
        title: "Report exported",
        description: "Your decision report has been downloaded as PDF.",
      });

      setTimeout(() => setIsComplete(false), 2000);
    } catch (error) {
      console.error("PDF export error:", error);
      toast({
        title: "Export failed",
        description: "There was an error generating your report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleExport}
      disabled={isExporting}
      className={cn("gap-2 transition-all duration-300", className)}
    >
      {isExporting ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Exporting...
        </>
      ) : isComplete ? (
        <>
          <Check className="w-4 h-4 text-path-open" />
          Downloaded
        </>
      ) : (
        <>
          <FileDown className="w-4 h-4" />
          Export PDF
        </>
      )}
    </Button>
  );
}
