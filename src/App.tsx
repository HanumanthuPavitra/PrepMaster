import { useState, useEffect } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";
import { UserProfile } from "./types";

// Navbar & Views
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import LandingView from "./views/LandingView";
import AuthView from "./views/AuthView";
import OnboardingView from "./views/OnboardingView";
import DashboardView from "./views/DashboardView";
import CompaniesView from "./views/CompaniesView";
import SkillsView from "./views/SkillsView";
import ProfileView from "./views/ProfileView";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoActive, setDemoActive] = useState(localStorage.getItem("prepmaster_demo_mode") === "true");

  // Client-Side Routing State
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Sync state with popstate (back/forward history clicks)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (newPath: string) => {
    window.history.pushState({}, "", newPath);
    setCurrentPath(newPath);
  };

  const handleSignOut = async () => {
    if (demoActive) {
      localStorage.removeItem("prepmaster_demo_mode");
      localStorage.removeItem("prepmaster_demo_profile");
      setDemoActive(false);
      setCurrentUser(null);
      setUserProfile(null);
      navigate("/");
    } else {
      try {
        await auth.signOut();
      } catch (err) {
        console.error("Sign out error:", err);
      }
      setCurrentUser(null);
      setUserProfile(null);
      navigate("/");
    }
  };

  // Auth State Listener
  useEffect(() => {
    if (demoActive) {
      setLoading(true);
      setCurrentUser({
        uid: "demo-user-123",
        email: "demo@prepmaster.edu",
        displayName: "Demo Student"
      } as any);

      const savedProfile = localStorage.getItem("prepmaster_demo_profile");
      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      } else {
        const blankProfile: UserProfile = {
          name: "Demo Student",
          email: "demo@prepmaster.edu",
          gradYear: "2026",
          dreamCompany: "",
          atsScore: 0,
          readinessPercentage: 0,
          extractedSkills: [],
          missingSkills: [],
          resumeFeedback: "Awaiting resume analysis.",
          isOnboarded: false,
          createdAt: new Date().toISOString()
        };
        setUserProfile(blankProfile);
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      if (user) {
        setCurrentUser(user);
        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data() as UserProfile;
            setUserProfile(data);
          } else {
            // New register or blank account - init base profile with isOnboarded: false
            const blankProfile: UserProfile = {
              name: "",
              email: user.email || "",
              gradYear: "2026",
              dreamCompany: "",
              atsScore: 0,
              readinessPercentage: 0,
              extractedSkills: [],
              missingSkills: [],
              resumeFeedback: "Awaiting resume analysis.",
              isOnboarded: false,
              createdAt: new Date().toISOString()
            };
            setUserProfile(blankProfile);
          }
        } catch (error) {
          console.error("Error retrieving user profile:", error);
          handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
        }
      } else {
        setCurrentUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [demoActive]);

  // Protected Routes State Machine and Enforcements
  useEffect(() => {
    if (loading) return;

    if (!currentUser) {
      // Unauthenticated users can only visit / or /auth
      if (currentPath !== "/" && currentPath !== "/auth") {
        navigate("/auth");
      }
    } else {
      // Authenticated users
      if (userProfile) {
        if (!userProfile.isOnboarded) {
          // Force onboarding if they haven't onboarded yet
          if (currentPath !== "/onboarding") {
            navigate("/onboarding");
          }
        } else {
          // Already onboarded users trying to visit onboarding or auth go straight to dashboard
          if (currentPath === "/onboarding" || currentPath === "/auth" || currentPath === "/") {
            navigate("/dashboard");
          }
        }
      }
    }
  }, [currentUser, userProfile, currentPath, loading]);

  // Loading Spinner
  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-50">
        <div className="relative">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        </div>
        <p className="mt-4 text-xs font-semibold text-gray-500 animate-pulse uppercase tracking-wider">
          Syncing Placement Platform State...
        </p>
      </div>
    );
  }

  // Dynamic Route Parameter Resolver for /skills/:skillName
  let activeSkillName = "DSA";
  if (currentPath.startsWith("/skills/")) {
    activeSkillName = currentPath.substring(8) || "DSA";
  }

  const isSidebarLayout = userProfile && userProfile.isOnboarded;

  if (isSidebarLayout) {
    let headerTitle = "Student Workspace";
    if (currentPath === "/dashboard") {
      headerTitle = "Student Workspace";
    } else if (currentPath === "/companies") {
      headerTitle = "Target Firms Directory";
    } else if (currentPath.startsWith("/skills/")) {
      headerTitle = "Skills Strategy Hub";
    } else if (currentPath === "/profile") {
      headerTitle = "Student Profile Settings";
    }

    return (
      <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-800 overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar 
          currentPath={currentPath}
          navigate={navigate}
          userProfile={userProfile}
          onSignOut={handleSignOut}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50/50">
          {/* Top Header */}
          <header className="h-16 border-b border-slate-200/80 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 sm:px-8 shrink-0 z-10">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              {headerTitle}
            </h1>
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="flex items-center text-[11px] sm:text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full border border-indigo-100 shadow-sm shadow-indigo-100/5">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
                </span>
                Target: <span className="font-bold ml-1 italic text-slate-900">{userProfile.dreamCompany || "Any Elite Firm"}</span>
              </div>
            </div>
          </header>

          {/* Scroll-Free/Scrollable Main Dashboard Container */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {currentPath === "/dashboard" && (
              <DashboardView userProfile={userProfile} navigate={navigate} />
            )}

            {currentPath === "/companies" && (
              <CompaniesView navigate={navigate} />
            )}

            {currentPath.startsWith("/skills/") && (
              <SkillsView skillName={activeSkillName} />
            )}

            {currentPath === "/profile" && currentUser && (
              <ProfileView 
                userId={currentUser.uid} 
                userProfile={userProfile} 
                onProfileUpdate={(updated) => setUserProfile(updated)}
                onSignOut={handleSignOut}
              />
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans text-slate-800">
      {/* Dynamic Header for Public Pages */}
      <Navbar 
        currentPath={currentPath} 
        navigate={navigate} 
        userProfile={null}
        onSignOut={handleSignOut}
      />

      {/* Main Layout Area */}
      <main className="flex-grow">
        {/* LANDING PAGE */}
        {currentPath === "/" && (
          <LandingView onGetStarted={() => navigate(currentUser ? "/dashboard" : "/auth")} />
        )}

        {/* AUTH PAGE */}
        {currentPath === "/auth" && (
          <AuthView 
            onSuccess={() => navigate("/dashboard")} 
            onDemoSignIn={() => {
              setDemoActive(true);
              navigate("/dashboard");
            }}
          />
        )}

        {/* ONBOARDING SCREEN */}
        {currentPath === "/onboarding" && currentUser && (
          <OnboardingView 
            userId={currentUser.uid} 
            userEmail={currentUser.email || ""}
            onOnboarded={(newProfile) => {
              if (demoActive) {
                localStorage.setItem("prepmaster_demo_profile", JSON.stringify(newProfile));
              }
              setUserProfile(newProfile);
              navigate("/dashboard");
            }}
          />
        )}
      </main>

      {/* Humble Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 font-semibold tracking-tight">
        <div>© 2026 PrepMaster Student Workspace. All rights reserved.</div>
      </footer>
    </div>
  );
}
