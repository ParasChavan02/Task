import * as React from "react";
import { cn } from "@/lib/utils";

interface SkillProgressBarProps {
  label: string;
  score: number;
  maxScore?: number;
  className?: string;
  delay?: number;
}

export function SkillProgressBar({ 
  label, 
  score, 
  maxScore = 9, 
  className,
  delay = 0 
}: SkillProgressBarProps) {
  const percentage = (score / maxScore) * 100;
  const [width, setWidth] = React.useState(0);

  // Animate on mount
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, 100 + delay);
    return () => clearTimeout(timer);
  }, [percentage, delay]);

  const getColor = (s: number) => {
    if (s >= 8) return "bg-emerald-500";
    if (s >= 6) return "bg-primary";
    if (s >= 4) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex justify-between items-end">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{label}</span>
        <span className="text-lg font-bold font-display text-foreground">{score.toFixed(1)}</span>
      </div>
      <div className="h-3 w-full bg-secondary rounded-full overflow-hidden shadow-inner">
        <div 
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", getColor(score))}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
