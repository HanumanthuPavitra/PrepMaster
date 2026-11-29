import React, { useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider 
} from "firebase/auth";
import { auth } from "../firebase";
import { motion } from "motion/react";
import { KeyRound, Mail, AlertCircle, ShieldCheck, Github, Sparkles } from "lucide-react";

interface AuthViewProps {
  onSuccess: () => void;
  onDemoSignIn?: () => void;
}

export default function AuthView({ onSuccess, onDemoSignIn }: AuthViewProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError("Please fill in all credentials.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      setLoading(false);
      return;
    }

    try {
      if (isSignUp) {
        // Create user
        await createUserWithEmailAndPassword(auth, email, password);
        // We will store the name in Firestore during the onboarding step
      } else {
        // Login user
        await signInWithEmailAndPassword(auth, email, password);
      }
      onSuccess();
    } catch (err: any) {
      console.error("Auth error:", err);
      if (err.code === "auth/email-already-in-use") {
        setError("This email address is already registered.");
      } else if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password" || err.code === "auth/user-not-found") {
        setError("Invalid email or password combination.");
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (err.code === "auth/operation-not-allowed") {
        setError(
          "Email & Password Sign-In is not enabled in your Firebase console. " +
          "To enable it, go to Firebase Console > Authentication > Sign-in method, " +
          "and enable Email/Password. Alternatively, use 'Enter Sandbox Demo Mode' below."
        );
      } else {
        setError(err.message || "An authentication error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      onSuccess();
    } catch (err: any) {
      console.warn("Google Sign-In failed or was blocked inside the iframe sandbox:", err);
      if (err.code === "auth/popup-blocked" || err.code === "auth/cancelled-popup-request") {
        setError("Google Auth popup was blocked or closed. Please try the Email login or open this application in a new browser tab.");
      } else {
        setError("Could not complete Google Auth. We highly recommend using the standard Email login below inside this sandbox.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDemoSignIn = () => {
    setError(null);
    setLoading(true);
    try {
      localStorage.setItem("prepmaster_demo_mode", "true");
      if (onDemoSignIn) {
        onDemoSignIn();
      } else {
        onSuccess();
      }
    } catch (err: any) {
      setError("Failed to enter Demo Mode.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration & light glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-45" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="z-10 w-full max-w-md space-y-8 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-2xl shadow-indigo-100/10"
      >
        {/* Title */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mb-4 shadow-inner">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h2>
          <p className="mt-2.5 text-sm text-slate-500">
            {isSignUp ? "Join other graduates launching their careers" : "Sign in to access your placement analytics"}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="flex items-start space-x-2.5 rounded-2xl bg-rose-50 p-4 text-sm text-rose-600 border border-rose-100">
            <AlertCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5 animate-bounce" />
            <div className="font-semibold leading-relaxed">{error}</div>
          </div>
        )}

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                <div className="relative mt-1.5">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-slate-400 text-sm font-bold">@</span>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700">Email Address</label>
              <div className="relative mt-1.5">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  required
                  placeholder="name@college.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Password</label>
              <div className="relative mt-1.5">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <KeyRound className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  required
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100/30 focus:outline-none transition-all duration-200"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full h-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-sm font-bold text-white shadow-lg shadow-indigo-600/15 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer border border-indigo-600/10"
          >
            {loading ? "Authenticating..." : isSignUp ? "Create Account" : "Sign In"}
          </button>
        </form>

        {/* Separator */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-100" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 font-semibold text-slate-400">Or continue with</span>
          </div>
        </div>

        {/* Social Authentication */}
        <div>
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="flex w-full h-12 items-center justify-center space-x-2.5 rounded-2xl border border-slate-200 bg-white text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-slate-900 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
          >
            {/* Google Vector Icon */}
            <svg className="h-5 w-5" viewBox="0 0 24 24" width="24" height="24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Google Sign-In</span>
          </button>
          
          <button
            type="button"
            onClick={handleDemoSignIn}
            disabled={loading}
            className="mt-3 flex w-full h-12 items-center justify-center space-x-2.5 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/30 text-sm font-bold text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
          >
            <Sparkles className="h-5 w-5 text-indigo-500" />
            <span>Enter Sandbox Demo Mode</span>
          </button>
          
          <p className="text-center text-[10px] text-slate-400 mt-3 leading-normal">
            Note: If third-party popups or Email Auth are restricted in your browser sandbox, please use the Sandbox Demo Mode.
          </p>
        </div>

        {/* Toggle */}
        <div className="text-center text-sm mt-6">
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}
            className="font-bold text-indigo-600 hover:text-indigo-700 focus:outline-none cursor-pointer"
          >
            {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
