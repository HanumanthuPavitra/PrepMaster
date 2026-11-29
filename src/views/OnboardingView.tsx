import React, { useState, useRef } from "react";
import { doc, setDoc } from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { UserProfile } from "../types";
import { MASTER_COMPANIES } from "../companiesData";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  Target, 
  Upload, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  CheckCircle, 
  AlertCircle,
  FileText
} from "lucide-react";

interface OnboardingViewProps {
  userId: string;
  userEmail: string;
  onOnboarded: (profile: UserProfile) => void;
}

export default function OnboardingView({ userId, userEmail, onOnboarded }: OnboardingViewProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [gradYear, setGradYear] = useState("2026");
  const [collegeName, setCollegeName] = useState("");
  const [dreamCompany, setDreamCompany] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);

  // Resume file and manual input
  const [file, setFile] = useState<File | null>(null);
  const [pastedResumeText, setPastedResumeText] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Analysis State
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzingStep, setAnalyzingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const analysisLogMessages = [
    "Reading resume document text...",
    "Extracting core keywords, technologies, and certifications...",
    "Matching credentials against target hiring expectations...",
    "Computing ATS match scoring...",
    "Structuring your personalized skills roadmap...",
    "Wrapping up analysis metrics..."
  ];

  // Filter companies for search
  const filteredCompanies = MASTER_COMPANIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.tier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // File drag & drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelection(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelection(e.target.files[0]);
    }
  };

  const handleFileSelection = (selectedFile: File) => {
    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File exceeds maximum size limit of 5MB.");
      return;
    }
    setFile(selectedFile);
    setError(null);

    // Read local file text if it's a plain text file
    if (selectedFile.type === "text/plain" || selectedFile.name.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setPastedResumeText(e.target.result as string);
        }
      };
      reader.readAsText(selectedFile);
    } else {
      // Simulate reading and populate placeholder text
      setPastedResumeText(
        `[Extracted from: ${selectedFile.name}]\n\nCandidate Name: ${name || "Applicant"}\nCollege: ${collegeName || "State University"}\nSelected Goal: Software Engineer placement target for ${dreamCompany || "Target"}.\n\nPlease copy-paste your complete text block here for precise AI keyword matching.`
      );
    }
  };

  const startAnalysisProgress = () => {
    setAnalyzingStep(0);
    const interval = setInterval(() => {
      setAnalyzingStep((prev) => {
        if (prev < analysisLogMessages.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 2800);
    return interval;
  };

  const handleSubmit = async () => {
    setError(null);

    const finalResumeText = pastedResumeText.trim();
    if (!finalResumeText) {
      setError("Please provide your resume details (either upload a file or paste text below).");
      return;
    }

    if (!dreamCompany) {
      setError("Please select a target Dream Company.");
      return;
    }

    setAnalyzing(true);
    const logInterval = startAnalysisProgress();

    try {
      // API call to the backend
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: finalResumeText,
          dreamCompany: dreamCompany
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to analyze resume. Please try again.");
      }

      const results = await response.json();

      // Enforce robust fallbacks
      const atsScore = Number(results.atsScore ?? 75);
      const readinessPercentage = Number(results.readinessPercentage ?? 60);
      const extractedSkills = Array.isArray(results.extractedSkills) ? results.extractedSkills : [];
      const missingSkills = Array.isArray(results.missingSkills) ? results.missingSkills : [];
      const resumeFeedback = typeof results.resumeFeedback === "string" ? results.resumeFeedback : "Resume matches foundational expectations.";

      // Construct UserProfile
      const profileData: UserProfile = {
        name: name || "Graduate Student",
        email: userEmail,
        gradYear: gradYear,
        dreamCompany: dreamCompany,
        atsScore,
        readinessPercentage,
        extractedSkills,
        missingSkills,
        resumeFeedback,
        isOnboarded: true,
        createdAt: new Date().toISOString()
      };

      // Write to Firestore database or localStorage if in demo mode
      const isDemo = localStorage.getItem("prepmaster_demo_mode") === "true";
      if (isDemo) {
        localStorage.setItem("prepmaster_demo_profile", JSON.stringify(profileData));
      } else {
        try {
          await setDoc(doc(db, "users", userId), profileData);
        } catch (fsErr) {
          handleFirestoreError(fsErr, OperationType.WRITE, `users/${userId}`);
        }
      }

      clearInterval(logInterval);
      onOnboarded(profileData);
    } catch (err: any) {
      console.error("Onboarding submission error:", err);
      setError(err.message || "A server error occurred during analysis.");
      setAnalyzing(false);
      clearInterval(logInterval);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration & light glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-45" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Progress logs full-screen skeleton when analyzing */}
      {analyzing && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50/98 backdrop-blur-md px-4 text-center">
          <div className="max-w-md w-full space-y-8">
            <div className="flex justify-center">
              {/* Premium glowing orbit loader */}
              <div className="relative">
                <div className="h-24 w-24 rounded-full border-2 border-dashed border-indigo-600/10 animate-spin" />
                <div className="absolute inset-0 h-24 w-24 rounded-full border-2 border-t-2 border-t-emerald-500 border-r-indigo-600 border-b-indigo-500 border-l-transparent animate-spin" style={{ animationDuration: '1.2s' }} />
                <div className="absolute inset-0 m-auto h-14 w-14 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-lg shadow-indigo-600/10">
                  <Sparkles className="h-6 w-6 text-indigo-600 animate-pulse" />
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                Evaluating Candidate Profile
              </h3>
              <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                Calibrating your resume layout against the hiring expectations for <strong className="text-slate-800">{dreamCompany}</strong>...
              </p>
            </div>

            {/* Seamless slide/fade text strings changing gracefully */}
            <div className="h-12 flex items-center justify-center bg-indigo-50/40 border border-indigo-100/40 rounded-2xl p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={analyzingStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="text-indigo-600 font-mono text-xs font-bold flex items-center justify-center space-x-2"
                >
                  <Sparkles className="h-4 w-4 text-indigo-500 animate-pulse" />
                  <span>{analysisLogMessages[analyzingStep]}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Premium Progress mapping bar */}
            <div className="space-y-1.5">
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200/40 p-[1px]">
                <motion.div 
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.3)]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((analyzingStep + 1) / analysisLogMessages.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-400 font-bold">
                <span>{Math.round(((analyzingStep + 1) / analysisLogMessages.length) * 100)}% analyzed</span>
                <span>mapping credentials...</span>
              </div>
            </div>

            {/* Shimmer Skeletons simulating resume parsing */}
            <div className="border border-slate-200/60 rounded-2xl bg-white p-5 shadow-sm space-y-4 text-left">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-xl bg-slate-100 animate-pulse shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 w-1/3 rounded bg-slate-200 animate-pulse" />
                  <div className="h-3 w-1/2 rounded bg-slate-100 animate-pulse" />
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="h-3 w-full rounded bg-slate-100 animate-pulse" />
                <div className="h-3 w-5/6 rounded bg-slate-100 animate-pulse" />
              </div>
              <div className="flex gap-2 pt-1">
                <div className="h-6 w-16 rounded-full bg-slate-100 animate-pulse" />
                <div className="h-6 w-20 rounded-full bg-slate-100 animate-pulse" />
              </div>
            </div>

            <p className="text-[11px] text-slate-400 font-semibold animate-pulse">
              This process completes in moments. Please do not refresh.
            </p>
          </div>
        </div>
      )}

      {/* Main card */}
      <div className="relative z-10 mx-auto max-w-2xl bg-white border border-slate-200/80 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-slate-100">
        
        {/* Header and Step Counters */}
        <div className="mb-8 border-b border-slate-100 pb-6 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Step {step} of 3</span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {step === 1 && "Personal Credentials"}
              {step === 2 && "Hiring Focus"}
              {step === 3 && "Document Intake & Review"}
            </h2>
          </div>
          
          {/* Circular step ticks */}
          <div className="flex space-x-1.5">
            {[1, 2, 3].map((num) => (
              <div 
                key={num} 
                className={`h-2 rounded-full transition-all duration-300 ${
                  num === step ? "w-8 bg-indigo-600" : "w-2 bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-6 flex items-start space-x-2.5 rounded-2xl bg-rose-50 p-4 text-sm text-rose-600 border border-rose-100 animate-pulse">
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
            <div className="font-semibold leading-relaxed">{error}</div>
          </div>
        )}

        {/* STEP 1: BASIC INFO */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-indigo-50 border border-indigo-100/60 p-5 flex items-start space-x-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 border border-indigo-200 mt-1 shrink-0">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Setup Your Student Profile</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Enter your academic credentials below. These are used to frame your readiness metrics.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Graduation Year</label>
                  <select
                    value={gradYear}
                    onChange={(e) => setGradYear(e.target.value)}
                    className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                  >
                    <option value="2024">2024 (Graduated)</option>
                    <option value="2025">2025 (Final Year)</option>
                    <option value="2026">2026 (Pre-Final Year)</option>
                    <option value="2027">2027 (Junior Year)</option>
                    <option value="2028">2028+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700">College / University Name</label>
                  <input
                    type="text"
                    required
                    placeholder="IIT Delhi / NIT Trichy"
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: GOAL SETTINGS */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-indigo-50 border border-indigo-100/60 p-5 flex items-start space-x-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 border border-indigo-200 mt-1 shrink-0">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Define Your Dream Goal</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Select your target hiring firm. The AI will cross-reference your credentials against this company's expectations.
                </p>
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Search & Select Target Firm</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Google, Flipkart, Swiggy..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowCompanyDropdown(true);
                  }}
                  onFocus={() => setShowCompanyDropdown(true)}
                  className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 px-4 pr-10 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400 text-xs font-semibold">
                  {dreamCompany ? "Selected" : "Select"}
                </div>
              </div>

              {/* Company Selection Box */}
              {showCompanyDropdown && (
                <div className="absolute z-20 mt-1.5 w-full max-h-[220px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl custom-scrollbar">
                  {filteredCompanies.length > 0 ? (
                    filteredCompanies.map((comp) => (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => {
                          setDreamCompany(comp.name);
                          setSearchQuery(comp.name);
                          setShowCompanyDropdown(false);
                        }}
                        className={`flex w-full items-center justify-between px-4 py-2.5 rounded-xl text-left text-sm transition-all ${
                          dreamCompany === comp.name
                            ? "bg-indigo-50 font-bold text-indigo-600 border border-indigo-100"
                            : "hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <span className="font-medium">{comp.name}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          comp.tier === "Product" ? "bg-indigo-50 text-indigo-600 border-indigo-100" :
                          comp.tier === "Startup" ? "bg-amber-50 text-amber-600 border-amber-100" :
                          "bg-slate-100 text-slate-500 border-slate-200"
                        }`}>
                          {comp.tier}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-center text-xs text-slate-400 font-semibold">
                      No matching companies found.
                    </div>
                  )}
                </div>
              )}
            </div>

            {dreamCompany && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Dream Target Locked</span>
                  <p className="text-base font-bold text-slate-900">{dreamCompany}</p>
                </div>
                <div className="rounded-full bg-emerald-50 border border-emerald-100 p-2 text-emerald-600">
                  <CheckCircle className="h-5 w-5" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: DOCUMENT INTAKE */}
        {step === 3 && (
          <div className="space-y-6">
            {/* Drag & Drop */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Upload Resume File</label>
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 ${
                  dragActive 
                    ? "border-indigo-500 bg-indigo-50" 
                    : file 
                    ? "border-emerald-300 bg-emerald-50/20" 
                    : "border-slate-200 bg-slate-50/30 hover:border-indigo-500 hover:bg-slate-50"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileInput}
                  accept=".pdf,.docx,.txt"
                  className="hidden"
                />

                <div className={`rounded-2xl p-3.5 mb-4 border ${file ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-indigo-50 text-indigo-600 border-indigo-100"}`}>
                  {file ? <FileText className="h-6 w-6" /> : <Upload className="h-6 w-6" />}
                </div>

                {file ? (
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">{file.name}</h5>
                    <p className="text-xs text-slate-400 mt-1">{(file.size / (1024 * 1024)).toFixed(2)} MB • Drag-and-drop to replace</p>
                  </div>
                ) : (
                  <div>
                    <h5 className="text-sm font-bold text-slate-800">Drag & Drop Resume File Here</h5>
                    <p className="text-xs text-slate-400 mt-1">Accepts PDF, DOCX, or TXT formats up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            {/* Pasted text review block */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-slate-700">Paste or Review Extracted Resume Text</label>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Supports precise matching</span>
              </div>
              <textarea
                rows={6}
                required
                placeholder="Paste your resume details, technical stack, internships, and project details here..."
                value={pastedResumeText}
                onChange={(e) => setPastedResumeText(e.target.value)}
                className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 px-4 text-xs font-mono text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
              />
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center space-x-1.5 px-5 py-2.5 rounded-2xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] transition-all cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => {
                if (step === 1 && (!name || !collegeName)) {
                  setError("Please fill in your profile credentials.");
                  return;
                }
                if (step === 2 && !dreamCompany) {
                  setError("Please select a dream company to focus on.");
                  return;
                }
                setError(null);
                setStep(step + 1);
              }}
              className="flex items-center space-x-1.5 px-6 py-2.5 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-sm font-bold text-white shadow-lg shadow-indigo-600/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Continue</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/10 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Sparkles className="h-4 w-4 animate-pulse text-indigo-100" />
              <span>Analyze & Build Dashboard</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
