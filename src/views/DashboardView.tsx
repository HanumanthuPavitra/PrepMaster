import { UserProfile } from "../types";
import CircleProgress from "../components/CircleProgress";
import { 
  Building, 
  CheckCircle2, 
  HelpCircle, 
  BookOpen, 
  TrendingUp, 
  User as UserIcon, 
  Sparkles, 
  ArrowRight,
  ChevronRight
} from "lucide-react";

interface DashboardViewProps {
  userProfile: UserProfile;
  navigate: (path: string) => void;
}

export default function DashboardView({ userProfile, navigate }: DashboardViewProps) {
  const readiness = userProfile.readinessPercentage ?? 0;
  
  // Custom styling for readiness meter
  const getReadinessGradient = (val: number) => {
    if (val < 50) return "from-rose-500 to-red-600 shadow-rose-500/20";
    if (val < 75) return "from-amber-400 to-orange-500 shadow-amber-500/20";
    return "from-teal-400 to-indigo-500 shadow-teal-500/20";
  };

  const missingSkills = userProfile.missingSkills || [];
  const extractedSkills = userProfile.extractedSkills || [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative z-10">
      {/* Welcome Banner */}
      <div className="relative mb-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-tr from-white via-slate-50/50 to-indigo-50/30 px-6 py-8 text-slate-800 shadow-2xl shadow-slate-100 sm:px-12 sm:py-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(79,70,229,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(79,70,229,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/5 blur-2xl" />
        <div className="absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-teal-500/5 blur-2xl" />
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2.5">
            <span className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 border border-indigo-100">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>Student Workspace</span>
            </span>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Welcome back, {userProfile.name}
            </h1>
            <p className="max-w-xl text-sm font-normal text-slate-500 leading-relaxed">
              Your resume analytics are synchronized. You are currently tracking placement readiness metrics for <span className="text-indigo-600 font-bold">{userProfile.dreamCompany}</span>.
            </p>
          </div>
          
          <button
            onClick={() => navigate("/profile")}
            className="inline-flex h-11 items-center justify-center space-x-2 rounded-2xl bg-slate-50 px-5 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <UserIcon className="h-4 w-4" />
            <span>Profile Settings</span>
          </button>
        </div>
      </div>

      {/* THREE DIAGNOSTIC ITEMS PANEL */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-10">
        
        {/* Metric 1: ATS SCORE */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-100 hover:border-slate-300 transition-all duration-300 flex flex-col items-center justify-center min-h-[220px]">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-5">ATS Match Score</span>
          <CircleProgress score={userProfile.atsScore} size={110} />
          <p className="text-xs text-center text-slate-500 font-semibold mt-5 leading-relaxed">
            {userProfile.atsScore >= 70 
              ? "✓ Score complies with recruitment screen standards." 
              : "⚠ Score requires optimization. Add key terms."}
          </p>
        </div>

        {/* Metric 2: COMPANY READINESS */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-100 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
          <div className="text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">Company Readiness</span>
            <div className="flex items-baseline space-x-1.5 justify-center md:justify-start mt-3">
              <span className="text-4xl font-black text-slate-900">{readiness}%</span>
              <span className="text-xs text-slate-400 font-bold">fit rate</span>
            </div>
          </div>

          <div className="space-y-2.5 my-4">
            <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200/50 p-[2px]">
              <div 
                className={`h-full rounded-full bg-gradient-to-r shadow-[0_0_12px_rgba(79,70,229,0.15)] transition-all duration-1000 ease-out ${getReadinessGradient(readiness)}`}
                style={{ width: `${readiness}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <span>Foundation</span>
              <span>Placement Ready</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed text-center md:text-left font-semibold border-t border-slate-100 pt-3">
            Matching credentials present vs. required by <strong>{userProfile.dreamCompany}</strong>.
          </p>
        </div>

        {/* Metric 3: PROFILE SUMMARY CARD */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-100 hover:border-slate-300 transition-all duration-300 flex flex-col justify-between min-h-[220px]">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-3">AI Expert Advice</span>
            <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 font-medium text-xs text-slate-600 leading-relaxed relative shadow-inner">
              <Sparkles className="absolute right-3.5 top-3.5 h-4 w-4 text-indigo-600 animate-pulse" />
              "{userProfile.resumeFeedback}"
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Target: <strong className="text-indigo-600 font-bold">{userProfile.dreamCompany}</strong></span>
            <span>Class of {userProfile.gradYear}</span>
          </div>
        </div>

      </div>

      {/* ACTION VIEW: MISSING & EXTRACTED SKILLS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        
        {/* Missing Skills Hub */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xl shadow-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center space-x-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 border border-amber-100 text-amber-600 text-xs font-black">!</span>
                <span>Missing Skills Strategy Hub</span>
              </h3>
              <p className="text-xs text-slate-500 font-normal leading-relaxed mt-1">
                Click any missing skill tag to open its dynamic preparation timeline, curated materials, and code playgrounds.
              </p>
            </div>
            
            <button
              onClick={() => navigate("/companies")}
              className="inline-flex h-9 items-center justify-center space-x-1.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 hover:bg-indigo-100/80 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>View Target Maps</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {missingSkills.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {missingSkills.map((skill, index) => (
                <div 
                  key={index}
                  onClick={() => navigate(`/skills/${encodeURIComponent(skill)}`)}
                  className="group flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:border-indigo-500/30 hover:bg-indigo-50/30 hover:shadow-sm cursor-pointer transition-all duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 rounded-full bg-amber-500 group-hover:bg-indigo-600 transition-colors" />
                    <span className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{skill}</span>
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 group-hover:border-indigo-500/30 text-slate-400 group-hover:text-indigo-600 bg-white group-hover:bg-indigo-50 transition-all">
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/20 p-8 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500 mb-3" />
              <h5 className="text-sm font-bold text-emerald-700">Zero Skill Gaps Detected!</h5>
              <p className="text-xs text-emerald-600/70 mt-1 leading-relaxed">
                You possess all the primary technical skills required by {userProfile.dreamCompany}. Transition straight to coding strategy!
              </p>
            </div>
          )}
        </div>

        {/* Extracted Skills Panel */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-100 flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-4 mb-4">
              <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center space-x-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-black">✓</span>
                <span>Extracted Credentials</span>
              </h3>
              <p className="text-[11px] text-slate-500 font-normal leading-relaxed mt-0.5">
                These qualifications were successfully parsed from your document.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
              {extractedSkills.map((skill, index) => (
                <span 
                  key={index}
                  className="inline-flex items-center rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-100 shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 p-4 flex items-start space-x-3">
            <BookOpen className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="text-xs font-bold text-indigo-700">Next-Step Strategy</h5>
              <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
                Complete preparation timelines for missing parameters first, then practice with question banks inside the <strong className="text-slate-700">Target Firms</strong> section.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
