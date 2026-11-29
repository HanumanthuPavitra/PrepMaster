import { motion } from "motion/react";

interface CircleProgressProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export default function CircleProgress({ score, size = 120, strokeWidth = 10 }: CircleProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  
  const isGood = score >= 70;
  const strokeColor = isGood ? "#10b981" : "#f59e0b"; // Energetic emerald green (#10b981) vs refined amber
  const bgStrokeColor = "rgba(0, 0, 0, 0.06)"; // Light crisp background track
  const glowShadow = isGood 
    ? "drop-shadow-[0_0_4px_rgba(16,185,129,0.3)]" 
    : "drop-shadow-[0_0_4px_rgba(245,158,11,0.3)]";

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center rounded-full p-2.5 bg-slate-50/50 border border-slate-100 shadow-sm">
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle track */}
          <circle
            stroke={bgStrokeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          {/* Animated progress circle */}
          <motion.circle
            className={`transition-all duration-1000 ease-out ${glowShadow}`}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>

        {/* Floating percentage label */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-black tracking-tight text-slate-950">
            {score}
          </span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">
            ATS SCORE
          </span>
        </div>
      </div>
    </div>
  );
}
