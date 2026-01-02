import { useState } from "react";
import { submitEducationState } from "../api";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Compass, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, title: "Education Status" },
  { id: 2, title: "Academic Details" },
  { id: 3, title: "Gap Details" },
  { id: 4, title: "Target Path" },
];

export default function InputFlow() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    educationStatus: "",
    lastQualification: "",
    board: "",
    subjects: "",
    year: "",
    gapDuration: "",
    gapReason: "",
    targetPath: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = async () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setLoading(true);
      setError("");
      try {
        // Prepare payload for backend
        const payload = {
          last_qualification: formData.lastQualification,
          board: formData.board,
          stream: formData.subjects,
          subjects: formData.subjects.split(',').map(s => s.trim()),
          current_status: formData.educationStatus,
          gap_years: formData.gapDuration === 'none' ? 0 : formData.gapDuration,
          age: 0 // Optionally collect age if needed
        };
        await submitEducationState(payload);
        navigate("/dashboard");
      } catch (err) {
        setError(err.message || 'Failed to submit education state');
      } finally {
        setLoading(false);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.educationStatus !== "";
      case 2:
        return formData.lastQualification !== "";
      case 3:
        return true; // Optional step
      case 4:
        return true; // Optional step
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-background to-secondary/30 flex flex-col">
      {/* Header */}
      <header className="p-4 sm:p-6">
        <Link to="/" className="inline-flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Compass className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground">
            PathLens
          </span>
        </Link>
      </header>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl">
          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300",
                      currentStep > step.id
                        ? "bg-path-open text-path-open-foreground"
                        : currentStep === step.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {currentStep > step.id ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      step.id
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "hidden sm:block w-16 lg:w-24 h-1 mx-2 rounded-full transition-all duration-300",
                        currentStep > step.id ? "bg-path-open" : "bg-muted"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Step {currentStep} of {steps.length}: {steps[currentStep - 1].title}
            </p>
          </div>

          {/* Form card */}
          <div className="glass-card p-6 sm:p-8 lg:p-10 animate-fade-in">
            {/* Step 1: Education Status */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    What's your current education status?
                  </h2>
                  <p className="text-muted-foreground">
                    This helps us understand your starting point
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    { value: "continuing", label: "Continuing my education" },
                    { value: "dropped", label: "Dropped out / Paused" },
                    { value: "switching", label: "Planning to switch paths" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => updateFormData("educationStatus", option.value)}
                      className={cn(
                        "w-full p-4 rounded-xl border-2 text-left transition-all duration-200",
                        formData.educationStatus === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50 hover:bg-accent/50"
                      )}
                    >
                      <span className="font-medium text-foreground">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Academic Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    Tell us about your academics
                  </h2>
                  <p className="text-muted-foreground">
                    Your educational background helps map possibilities
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Last Completed Qualification</Label>
                    <Select
                      value={formData.lastQualification}
                      onValueChange={(v) => updateFormData("lastQualification", v)}
                    >
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select qualification" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10th">10th Standard</SelectItem>
                        <SelectItem value="12th">12th Standard</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                        <SelectItem value="masters">Master's Degree</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Board / University</Label>
                    <Input
                      placeholder="e.g., CBSE, State Board, Delhi University"
                      value={formData.board}
                      onChange={(e) => updateFormData("board", e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Subjects / Stream</Label>
                    <Input
                      placeholder="e.g., Science with PCM, Commerce"
                      value={formData.subjects}
                      onChange={(e) => updateFormData("subjects", e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Year of Completion</Label>
                    <Input
                      placeholder="e.g., 2023"
                      value={formData.year}
                      onChange={(e) => updateFormData("year", e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Gap Details */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    Any gaps in your education?
                  </h2>
                  <p className="text-muted-foreground">
                    This is optional — gaps are normal and don't define you
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Gap Duration (if any)</Label>
                    <Select
                      value={formData.gapDuration}
                      onValueChange={(v) => updateFormData("gapDuration", v)}
                    >
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No gap</SelectItem>
                        <SelectItem value="less-1">Less than 1 year</SelectItem>
                        <SelectItem value="1-2">1-2 years</SelectItem>
                        <SelectItem value="2-3">2-3 years</SelectItem>
                        <SelectItem value="more-3">More than 3 years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Reason (Optional)</Label>
                    <Select
                      value={formData.gapReason}
                      onValueChange={(v) => updateFormData("gapReason", v)}
                    >
                      <SelectTrigger className="h-12 rounded-xl">
                        <SelectValue placeholder="Select reason (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="health">Health reasons</SelectItem>
                        <SelectItem value="financial">Financial constraints</SelectItem>
                        <SelectItem value="personal">Personal circumstances</SelectItem>
                        <SelectItem value="career">Exploring career options</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Target Path */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    What are you interested in?
                  </h2>
                  <p className="text-muted-foreground">
                    This is optional — we'll show all possibilities either way
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Target Degree / Field (Optional)</Label>
                    <Input
                      placeholder="e.g., B.Tech in Computer Science, MBA, Law"
                      value={formData.targetPath}
                      onChange={(e) => updateFormData("targetPath", e.target.value)}
                      className="h-12 rounded-xl"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-accent/50 border border-border">
                    <p className="text-sm text-muted-foreground">
                      💡 Don't worry if you're unsure. PathLens will show you all
                      available options based on your profile.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              <Button
                variant="ghost"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>

              <Button
                variant="hero"
                onClick={nextStep}
                disabled={!canProceed() || loading}
                className="gap-2"
              >
                {loading ? 'Submitting...' : (currentStep === 4 ? "Generate My Pathway Map" : "Continue")}
                <ArrowRight className="w-4 h-4" />
              </Button>
              {error && <div className="mt-2 text-red-600">{error}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
