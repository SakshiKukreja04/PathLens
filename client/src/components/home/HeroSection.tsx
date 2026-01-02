import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, LayoutDashboard } from "lucide-react";
import { DecisionMap } from "./DecisionMap";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/30 via-background to-background" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-border mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-path-open animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">
                Navigate your educational journey
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up">
              Education isn't linear.
              <br />
              <span className="text-primary">Your decisions</span>
              <br />
              shouldn't be blind.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Explore what paths stay open, which ones close, and how to recover — 
              before regret sets in.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/input">
                  <Search className="w-5 h-5" />
                  Explore Your Options
                </Link>
              </Button>
              <Button variant="hero-secondary" size="xl" asChild>
                <Link to="/dashboard/demo">
                  <LayoutDashboard className="w-5 h-5" />
                  See a Sample Dashboard
                </Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              No sign-up required to explore
            </p>
          </div>

          {/* Right visual - Decision Map */}
          <div className="relative lg:h-[600px] flex items-center justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <DecisionMap />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
