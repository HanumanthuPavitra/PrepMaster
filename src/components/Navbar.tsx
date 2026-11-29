import { auth } from "../firebase";
import { UserProfile } from "../types";
import { LogOut, BookOpen, Layers, User as UserIcon, Award, Compass } from "lucide-react";

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
  userProfile: UserProfile | null;
  onSignOut: () => void;
}

export default function Navbar({ currentPath, navigate, userProfile, onSignOut }: NavbarProps) {
  const handleSignOut = async () => {
    try {
      await auth.signOut();
      onSignOut();
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const isLinkActive = (path: string) => {
    if (path === "/dashboard" && currentPath === "/dashboard") return true;
    if (path === "/companies" && currentPath === "/companies") return true;
    if (path === "/profile" && currentPath === "/profile") return true;
    if (path === "/skills" && currentPath.startsWith("/skills")) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div 
          onClick={() => navigate(userProfile ? "/dashboard" : "/")} 
          className="flex cursor-pointer items-center space-x-2.5 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-600/10 group-hover:scale-105 transition-all">
            <Award className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 sm:block hidden">
            Prep<span className="text-indigo-600 font-extrabold">Master</span>
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900 sm:hidden block">
            P<span className="text-indigo-600 font-extrabold">M</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        {userProfile && (
          <nav className="hidden md:flex items-center space-x-1.5">
            <button
              onClick={() => navigate("/dashboard")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                isLinkActive("/dashboard")
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Workspace</span>
            </button>
            <button
              onClick={() => navigate("/companies")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                isLinkActive("/companies")
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Target Firms</span>
            </button>
            <button
              onClick={() => navigate(`/skills/DSA`)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                isLinkActive("/skills")
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Skills Hub</span>
            </button>
          </nav>
        )}

        {/* Right side controls */}
        <div className="flex items-center space-x-4">
          {userProfile ? (
            <div className="flex items-center space-x-3">
              {/* Profile Shortcut */}
              <button
                onClick={() => navigate("/profile")}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border transition-all ${
                  isLinkActive("/profile")
                    ? "border-indigo-500 bg-indigo-50 text-indigo-600"
                    : "border-slate-200 hover:border-slate-300 text-slate-700 bg-slate-50"
                }`}
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white text-xs font-bold uppercase">
                  {userProfile.name ? userProfile.name.charAt(0) : "U"}
                </div>
                <span className="text-sm font-medium max-w-[100px] truncate hidden sm:inline text-slate-800">
                  {userProfile.name.split(" ")[0]}
                </span>
              </button>

              {/* Logout Button */}
              <button
                onClick={handleSignOut}
                title="Sign Out"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-all"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigate("/auth")}
                className="inline-flex h-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 px-5 text-sm font-bold text-white shadow-md shadow-indigo-600/15 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Navigation Rail */}
      {userProfile && (
        <div className="md:hidden flex items-center justify-around border-t border-slate-200 bg-white py-2 px-2">
          <button
            onClick={() => navigate("/dashboard")}
            className={`flex flex-col items-center space-y-1 text-[11px] font-bold py-1 px-3 rounded-lg transition-all ${
              isLinkActive("/dashboard") ? "text-indigo-600" : "text-slate-400"
            }`}
          >
            <Compass className="h-5 w-5" />
            <span>Workspace</span>
          </button>
          <button
            onClick={() => navigate("/companies")}
            className={`flex flex-col items-center space-y-1 text-[11px] font-bold py-1 px-3 rounded-lg transition-all ${
              isLinkActive("/companies") ? "text-indigo-600" : "text-slate-400"
            }`}
          >
            <Layers className="h-5 w-5" />
            <span>Firms</span>
          </button>
          <button
            onClick={() => navigate(`/skills/DSA`)}
            className={`flex flex-col items-center space-y-1 text-[11px] font-bold py-1 px-3 rounded-lg transition-all ${
              isLinkActive("/skills") ? "text-indigo-600" : "text-slate-400"
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>Skills</span>
          </button>
          <button
            onClick={() => navigate("/profile")}
            className={`flex flex-col items-center space-y-1 text-[11px] font-bold py-1 px-3 rounded-lg transition-all ${
              isLinkActive("/profile") ? "text-indigo-600" : "text-slate-400"
            }`}
          >
            <UserIcon className="h-5 w-5" />
            <span>Profile</span>
          </button>
        </div>
      )}
    </header>
  );
}
