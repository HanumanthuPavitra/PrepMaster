import React, { useState } from "react";
import { UserProfile } from "../types";
import { doc, setDoc } from "firebase/firestore";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { MASTER_COMPANIES } from "../companiesData";
import { 
  User as UserIcon, 
  Settings, 
  Award, 
  Calendar, 
  Building, 
  RefreshCcw, 
  CheckCircle, 
  Sparkles, 
  LogOut,
  AlertCircle
} from "lucide-react";

interface ProfileViewProps {
  userId: string;
  userProfile: UserProfile;
  onProfileUpdate: (profile: UserProfile) => void;
  onSignOut: () => void;
}

export default function ProfileView({ userId, userProfile, onProfileUpdate, onSignOut }: ProfileViewProps) {
  const [name, setName] = useState(userProfile.name);
  const [gradYear, setGradYear] = useState(userProfile.gradYear);
  const [dreamCompany, setDreamCompany] = useState(userProfile.dreamCompany);
  const [searchQuery, setSearchQuery] = useState(userProfile.dreamCompany);
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);

  // States for actions
  const [updating, setUpdating] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredCompanies = MASTER_COMPANIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setStatusMsg(null);
    setErrorMsg(null);

    try {
      // If they changed the dream company, we can compute a dynamic readiness adjustment based on skills overlap
      let finalAtsScore = userProfile.atsScore;
      let finalReadiness = userProfile.readinessPercentage;
      let finalMissing = userProfile.missingSkills;

      const isCompanyChanged = dreamCompany !== userProfile.dreamCompany;
      if (isCompanyChanged) {
        // Fetch target company requirements
        const compData = MASTER_COMPANIES.find(c => c.name.toLowerCase() === dreamCompany.toLowerCase());
        if (compData) {
          const reqSkills = compData.cardA.requiredSkills || [];
          const extSkills = userProfile.extractedSkills || [];

          // Compute overlapping and missing
          const matching = extSkills.filter(s => reqSkills.some(rs => rs.toLowerCase() === s.toLowerCase()));
          const missing = reqSkills.filter(rs => !extSkills.some(s => s.toLowerCase() === rs.toLowerCase()));

          finalReadiness = reqSkills.length > 0 
            ? Math.round((matching.length / reqSkills.length) * 100) 
            : 100;
          finalMissing = missing;
        }
      }

      const updatedProfile: UserProfile = {
        ...userProfile,
        name,
        gradYear,
        dreamCompany,
        readinessPercentage: finalReadiness,
        missingSkills: finalMissing,
        createdAt: new Date().toISOString()
      };

      // Save to Firestore or localStorage if in demo mode
      const isDemo = localStorage.getItem("prepmaster_demo_mode") === "true";
      if (isDemo) {
        localStorage.setItem("prepmaster_demo_profile", JSON.stringify(updatedProfile));
      } else {
        try {
          await setDoc(doc(db, "users", userId), updatedProfile);
        } catch (fsErr) {
          handleFirestoreError(fsErr, OperationType.WRITE, `users/${userId}`);
        }
      }
      
      onProfileUpdate(updatedProfile);
      setStatusMsg("Profile updated successfully!");
      if (isCompanyChanged) {
        setStatusMsg("Goal updated successfully! Placement readiness metrics recalculated.");
      }
    } catch (err: any) {
      console.error("Profile save error:", err);
      setErrorMsg("Failed to update profile settings.");
    } finally {
      setUpdating(false);
    }
  };

  const handleTriggerReOnboard = () => {
    // Force re-onboarding by updating state to show the intake screen
    const resetProfile: UserProfile = {
      ...userProfile,
      isOnboarded: false
    };
    onProfileUpdate(resetProfile);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 relative z-10">
      {/* Upper Title banner */}
      <div className="mb-8 border-b border-slate-200/80 pb-5">
        <span className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 border border-indigo-100 mb-2">
          <Settings className="h-3.5 w-3.5" />
          <span>User Configuration</span>
        </span>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Student Profile</h1>
        <p className="text-sm text-slate-500 font-normal mt-1.5">
          Manage your personal identifiers, target aspirations, and track career readiness progress.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        
        {/* Left side column: Stats & Overview */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-100 text-center">
            {/* Avatar */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 text-2xl font-black uppercase shadow-inner mb-4">
              {userProfile.name ? userProfile.name.charAt(0) : "U"}
            </div>

            <h3 className="text-lg font-bold text-slate-900 tracking-tight">{userProfile.name}</h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">{userProfile.email}</p>

            <div className="mt-6 pt-5 border-t border-slate-100 flex justify-around text-center">
              <div>
                <span className="text-2xl font-black text-indigo-600">{userProfile.atsScore}</span>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">ATS Rating</span>
              </div>
              <div className="border-l border-slate-100" />
              <div>
                <span className="text-2xl font-black text-emerald-600">{userProfile.readinessPercentage}%</span>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Fit Rate</span>
              </div>
            </div>
          </div>

          {/* Quick Stats checklist */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-100">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center space-x-2 mb-4 border-b border-slate-100 pb-2">
              <Award className="h-4.5 w-4.5 text-slate-400" />
              <span>Progress Checklist</span>
            </h4>

            <div className="space-y-3.5 text-xs text-slate-600 font-semibold">
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>Account Registered</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>Onboarding Completed</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span>Resume Key-terms Parsed</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <div className="h-4 w-4 rounded-full border-2 border-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.3)] animate-pulse shrink-0" />
                <span className="text-indigo-600 font-extrabold">Hiring Roadmap Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side columns: Settings Form */}
        <div className="md:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-slate-100">
          
          {statusMsg && (
            <div className="mb-6 flex items-start space-x-2.5 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-700 border border-emerald-100">
              <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
              <div className="font-semibold leading-relaxed">{statusMsg}</div>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 flex items-start space-x-2.5 rounded-2xl bg-rose-50 p-4 text-sm text-rose-600 border border-rose-100">
              <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
              <div className="font-semibold leading-relaxed">{errorMsg}</div>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-6">
            <h4 className="text-base font-bold text-slate-900 tracking-tight flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Settings className="h-5 w-5 text-indigo-600" />
              <span>Account Credentials</span>
            </h4>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700">Student Name</label>
                <div className="relative mt-1.5">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 text-sm">
                    @
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-2.5 pl-9 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100/30 transition-all shadow-inner"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Class Year</label>
                  <div className="relative mt-1.5">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <select
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100/30 transition-all shadow-inner cursor-pointer"
                    >
                      <option value="2024">2024 (Graduated)</option>
                      <option value="2025">2025 (Final Year)</option>
                      <option value="2026">2026 (Pre-Final Year)</option>
                      <option value="2027">2027 (Junior Year)</option>
                      <option value="2028">2028+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700">Target Dream Company</label>
                  <div className="relative mt-1.5">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                      <Building className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setDreamCompany(e.target.value);
                        setShowCompanyDropdown(true);
                      }}
                      onFocus={() => setShowCompanyDropdown(true)}
                      className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100/30 transition-all shadow-inner"
                    />

                    {/* Company Search Dropdown */}
                    {showCompanyDropdown && (
                      <div className="absolute z-20 mt-1.5 w-full max-h-[160px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xl custom-scrollbar">
                        {filteredCompanies.map((comp) => (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => {
                              setDreamCompany(comp.name);
                              setSearchQuery(comp.name);
                              setShowCompanyDropdown(false);
                            }}
                            className="block w-full text-left px-3.5 py-2 text-xs font-semibold rounded-lg text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors"
                          >
                            {comp.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                type="submit"
                disabled={updating}
                className="inline-flex h-11 items-center justify-center rounded-2xl bg-indigo-600 px-6 text-sm font-extrabold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-500 hover:shadow-indigo-600/25 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
              >
                {updating ? "Saving Credentials..." : "Save Settings"}
              </button>

              <button
                type="button"
                onClick={handleTriggerReOnboard}
                className="inline-flex h-11 items-center justify-center space-x-1.5 rounded-2xl border border-slate-200 bg-slate-50 px-5 text-sm font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98] transition-all cursor-pointer"
              >
                <RefreshCcw className="h-4 w-4" />
                <span>Re-Analyze Resume</span>
              </button>
            </div>
          </form>

          {/* Danger zone block */}
          <div className="mt-8 pt-8 border-t border-slate-100 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Account Operations</h4>
            <button
              onClick={async () => {
                await auth.signOut();
                onSignOut();
              }}
              className="inline-flex h-11 items-center justify-center space-x-2 rounded-2xl border border-rose-200 hover:border-rose-300 text-rose-600 bg-rose-50 hover:bg-rose-100 px-5 text-sm font-bold transition-all active:scale-[0.98] cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out of Profile</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
