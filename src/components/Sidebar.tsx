import { auth } from "../firebase";
import { UserProfile } from "../types";
import { 
  LogOut, 
  Layers, 
  User as UserIcon, 
  Award, 
  Compass,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

interface NavItem {
  name: string;
  path: string;
  icon: any;
  isActivePattern?: string;
}

interface SidebarProps {
  currentPath: string;
  navigate: (path: string) => void;
  userProfile: UserProfile;
  onSignOut: () => void;
}

export default function Sidebar({ currentPath, navigate, userProfile, onSignOut }: SidebarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const navItems: NavItem[] = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: Compass,
    },
    {
      name: "Companies",
      path: "/companies",
      icon: Layers,
    },
    {
      name: "My Profile",
      path: "/profile",
      icon: UserIcon,
    }
  ];

  return (
    <>
      {/* Desktop Left-Hand Sidebar */}
      <aside className="hidden md:flex w-64 bg-white text-slate-700 flex-col h-screen shrink-0 border-r border-slate-200/80 shadow-[1px_0_10px_rgba(0,0,0,0.01)]">
        <div 
          onClick={() => navigate("/dashboard")} 
          className="p-6 flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-indigo-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/10 group-hover:scale-105 transition-all duration-300">
            <Award className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">PrepMaster</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-1.5 mt-4">
          {navItems.map((item) => {
            const active = item.isActivePattern 
              ? currentPath.startsWith(item.isActivePattern) 
              : isLinkActive(item.path);

            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-semibold tracking-tight transition-all duration-200 text-left hover:scale-[1.02] active:scale-[0.98] ${
                  active
                    ? "bg-indigo-50 text-indigo-600 border-l-2 border-indigo-600 font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon className={`w-5 h-5 mr-3 shrink-0 transition-colors ${active ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Desktop Sidebar Footer */}
        <div className="p-4 mt-auto border-t border-slate-100">
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
            <div 
              onClick={() => navigate("/profile")}
              className="flex items-center space-x-2.5 cursor-pointer min-w-0 flex-1"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs uppercase shrink-0 shadow-inner">
                {userProfile.name ? userProfile.name.charAt(0) : "U"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-800 truncate">{userProfile.name || "Student"}</p>
                <p className="text-[10px] text-slate-500 truncate font-mono">
                  {userProfile.gradYear} Grad • {userProfile.dreamCompany || "Goal"}
                </p>
              </div>
            </div>

            <button
              onClick={handleSignOut}
              title="Sign Out"
              className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden h-16 bg-white text-slate-900 flex items-center justify-between px-4 shrink-0 border-b border-slate-200/80 w-full z-40 backdrop-blur-md">
        <div 
          onClick={() => navigate("/dashboard")} 
          className="flex items-center space-x-2.5 cursor-pointer"
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-indigo-500 rounded-lg flex items-center justify-center text-white">
            <Award className="w-4.5 h-4.5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">PrepMaster</span>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-slate-500 hover:text-slate-800"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-white border-b border-slate-200/80 z-30 shadow-xl py-4 px-4 space-y-1.5 backdrop-blur-lg animate-fadeIn">
          {navItems.map((item) => {
            const active = item.isActivePattern 
              ? currentPath.startsWith(item.isActivePattern) 
              : isLinkActive(item.path);

            return (
              <button
                key={item.name}
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(item.path);
                }}
                className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-bold text-left transition-all ${
                  active
                    ? "bg-indigo-50 text-indigo-600 border-l-2 border-indigo-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <item.icon className="w-5 h-5 mr-3 shrink-0" />
                <span>{item.name}</span>
              </button>
            );
          })}
          
          <div className="border-t border-slate-100 pt-4 mt-2 flex items-center justify-between px-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-indigo-600 flex items-center justify-center font-bold text-white text-xs uppercase">
                {userProfile.name ? userProfile.name.charAt(0) : "U"}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800">{userProfile.name || "Student"}</p>
                <p className="text-[10px] text-slate-500">{userProfile.dreamCompany}</p>
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleSignOut();
              }}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-bold text-rose-500 rounded-lg hover:bg-rose-50"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
