import { useState } from "react";
import { Company, InterviewQuestion } from "../types";
import { MASTER_COMPANIES } from "../companiesData";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Layers, 
  HelpCircle, 
  Compass, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Info, 
  BookOpen, 
  Eye, 
  EyeOff,
  Flame,
  Sparkles
} from "lucide-react";

interface CompaniesViewProps {
  navigate: (path: string) => void;
}

export default function CompaniesView({ navigate }: CompaniesViewProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Product" | "Service" | "Startup">("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Handler for when a skill tag is clicked, navigating the student straight to its skill page
  const handleSkillClick = (skillName: string) => {
    navigate(`/skills/${encodeURIComponent(skillName)}`);
  };

  // Filter companies based on active tier tab and search text
  const filteredCompanies = MASTER_COMPANIES.filter((comp) => {
    const matchesTab = activeTab === "All" || comp.tier === activeTab;
    const matchesSearch = 
      comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comp.cardA.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative z-10">
      {/* Page Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <span className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 border border-indigo-100 mb-2">
            <Layers className="h-3.5 w-3.5" />
            <span>Company Blueprints</span>
          </span>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Target Firms Directory</h1>
          <p className="text-sm text-slate-500 font-normal mt-1.5 leading-relaxed">
            Analyze the hiring standards and live screening strategies for all 50 pre-mapped tech giants.
          </p>
        </div>
        
        {/* Search Input */}
        <div className="relative max-w-md w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            placeholder="Search by company name or skill..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100/30 transition-all shadow-xl shadow-slate-100"
          />
        </div>
      </div>

      {/* Categorization Tabs */}
      <div className="flex border-b border-slate-200/80 mb-8 overflow-x-auto whitespace-nowrap scrollbar-hide custom-scrollbar">
        {(["All", "Product", "Service", "Startup"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`border-b-2 py-4 px-6 text-sm font-bold tracking-tight transition-all cursor-pointer ${
              activeTab === tab
                ? "border-indigo-600 text-indigo-600 font-extrabold"
                : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800"
            }`}
          >
            {tab === "All" && "All Companies (50)"}
            {tab === "Product" && "Product-Based (20)"}
            {tab === "Service" && "Service-Based (20)"}
            {tab === "Startup" && "Startups & Tech-Product (10)"}
          </button>
        ))}
      </div>

      {/* Grid of Company Cards */}
      {filteredCompanies.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCompanies.map((comp) => (
            <CompanyItemCard 
              key={comp.id} 
              company={comp} 
              onSkillClick={handleSkillClick} 
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center max-w-md mx-auto mt-12">
          <Search className="mx-auto h-10 w-10 text-slate-400 mb-4" />
          <h3 className="text-lg font-bold text-slate-800">No Target Firms Found</h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Your search query did not match any of our 50 master companies. Try looking for skills like "DSA", "Java", or "SQL".
          </p>
        </div>
      )}
    </div>
  );
}

/* Individual Company Item Component supporting dynamic Card A & B dual-view state */
function CompanyItemCard({ company, onSkillClick }: { company: Company; onSkillClick: (skill: string) => void; key?: string }) {
  // false = Face A (Required Skills), true = Face B (Interview strategy map)
  const [showInterviewMap, setShowInterviewMap] = useState(false);

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-100 hover:shadow-[0_12px_30px_rgba(79,70,229,0.08)] hover:border-indigo-500/30 transition-all duration-300 relative overflow-hidden min-h-[380px]">
      
      {/* Tier Label Tag */}
      <div className="absolute top-6 right-6">
        <span className={`text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
          company.tier === "Product" ? "bg-indigo-50 text-indigo-600 border-indigo-100 shadow-sm" :
          company.tier === "Startup" ? "bg-amber-50 text-amber-700 border-amber-100 shadow-sm" :
          "bg-slate-50 text-slate-500 border-slate-200/80"
        }`}>
          {company.tier}
        </span>
      </div>

      {/* Card Header */}
      <div className="mb-4 pr-16">
        <h3 className="text-xl font-bold text-slate-900 tracking-tight flex items-center space-x-2">
          <span>{company.name}</span>
        </h3>
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-1">
          {company.tier === "Product" ? "Product Engineering" : company.tier === "Startup" ? "Hypergrowth Tech" : "Enterprise Systems"}
        </p>
      </div>

      {/* CORE DUAL CONTENT TOGGLE VIEW */}
      <div className="flex-grow my-4 relative">
        <AnimatePresence mode="wait">
          {!showInterviewMap ? (
            /* CARD FACE A: REQUIRED SKILLS */
            <motion.div
              key="face-a"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="space-y-4"
            >
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 block">Required Skillset</span>
              <div className="flex flex-wrap gap-1.5 max-h-[160px] overflow-y-auto pr-1 custom-scrollbar">
                {(company.cardA?.requiredSkills || []).map((skill, i) => (
                  <button
                    key={i}
                    onClick={() => onSkillClick(skill)}
                    className="inline-flex items-center text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200/85 px-2.5 py-1.5 rounded-xl hover:border-indigo-500/40 hover:text-indigo-600 hover:bg-indigo-50 active:scale-[0.97] transition-all cursor-pointer shadow-sm"
                  >
                    {skill}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 font-normal leading-relaxed pt-2">
                Note: Click any skill chip above to open study blueprints and sandbox targets instantly.
              </p>
            </motion.div>
          ) : (
            /* CARD FACE B: INTERVIEW STRATEGY (ROUNDS & INTERVIEW QUESTIONS) */
            <motion.div
              key="face-b"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="space-y-5"
            >
              {/* Step-by-Step Test Rounds */}
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600 block mb-2">Selection Pipeline</span>
                <div className="flex flex-wrap gap-1.5">
                  {(company.cardB?.testRounds || []).map((round, idx) => (
                    <span 
                      key={idx}
                      className="inline-flex items-center text-[10px] font-extrabold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-lg"
                    >
                      <span className="mr-1 text-indigo-500 font-black">{idx + 1}.</span>
                      {round}
                    </span>
                  ))}
                </div>
              </div>

              {/* Accordion list of Interview Questions with Hidden Hints */}
              <div className="space-y-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 block">Sample Assessment Screening</span>
                <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 custom-scrollbar">
                  {(company.cardB?.interviewQuestions || []).map((q, qidx) => (
                    <QuestionAccordionItem key={qidx} q={q} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card Action Footer */}
      <div className="border-t border-slate-100 pt-4 mt-2">
        <button
          onClick={() => setShowInterviewMap(!showInterviewMap)}
          className={`flex w-full items-center justify-center space-x-1.5 py-2.5 px-4 rounded-2xl text-xs font-bold active:scale-[0.98] transition-all cursor-pointer ${
            showInterviewMap 
              ? "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800" 
              : "bg-indigo-600 text-white shadow-lg shadow-indigo-600/10 hover:bg-indigo-500 hover:shadow-indigo-600/20"
          }`}
        >
          <Flame className="h-3.5 w-3.5" />
          <span>{showInterviewMap ? "Back to Required Skills" : "View Interview Map"}</span>
        </button>
      </div>

    </div>
  );
}

/* Local accordion item subcomponent for interview questions to track open/closed hint states */
function QuestionAccordionItem({ q }: { q: InterviewQuestion; key?: number }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3 text-xs shadow-inner">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          {/* Domain tag */}
          <span className={`inline-block text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded border ${
            q.domain === "Coding" ? "bg-rose-50 text-rose-600 border-rose-100" :
            q.domain === "System Design" ? "bg-violet-50 text-violet-600 border-violet-100" :
            q.domain === "CS Core" ? "bg-sky-50 text-sky-600 border-sky-100" :
            q.domain === "Aptitude" ? "bg-amber-50 text-amber-700 border-amber-100" :
            "bg-emerald-50 text-emerald-600 border-emerald-100"
          }`}>
            {q.domain}
          </span>
          <p className="font-semibold text-slate-800 leading-relaxed mt-1">"{q.question}"</p>
        </div>
      </div>

      {/* Expandable Hint Toggle */}
      <div className="mt-2.5">
        <button
          type="button"
          onClick={() => setShowHint(!showHint)}
          className="inline-flex items-center space-x-1 text-[10px] font-bold text-indigo-600 hover:text-indigo-500 cursor-pointer"
        >
          {showHint ? (
            <>
              <EyeOff className="h-3 w-3" />
              <span>Hide Hint</span>
            </>
          ) : (
            <>
              <Eye className="h-3 w-3" />
              <span>Reveal Strategy Hint</span>
            </>
          )}
        </button>

        {showHint && (
          <div className="mt-1.5 rounded-lg bg-indigo-50/50 border border-indigo-100 p-2.5 text-[11px] text-slate-600 font-normal leading-relaxed animate-slideDown">
            {q.hint}
          </div>
        )}
      </div>
    </div>
  );
}
