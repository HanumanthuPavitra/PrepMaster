import { motion } from "motion/react";
import { Award, Briefcase, ChevronRight, Compass, Sparkles, TrendingUp } from "lucide-react";

interface LandingViewProps {
  onGetStarted: () => void;
}

export default function LandingView({ onGetStarted }: LandingViewProps) {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-slate-50">
      {/* Decorative Grid & Light Rays */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70" />
      
      {/* Ambient background glows */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-60 left-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      {/* Hero Container */}
      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 sm:pt-28 lg:px-8 lg:pb-32 z-10">
        <div className="text-center">
          {/* Subtle AI Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-600 border border-indigo-100 shadow-sm shadow-indigo-100/5 mb-8"
          >
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-indigo-600" />
            <span>AI-Powered Placement Strategy Engine</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl leading-tight"
          >
            Bridge the Gap to Your <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 bg-clip-text text-transparent drop-shadow-sm">
              Dream Tech Career
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-8 max-w-2xl text-base sm:text-lg text-slate-500 leading-relaxed font-normal"
          >
            Upload your resume, select your dream firm from our database of top-tier tech giants, and unlock an expert AI-driven readiness map with custom learning timelines.
          </motion.p>

          {/* Call to Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 flex justify-center"
          >
            <button
              onClick={onGetStarted}
              className="group inline-flex h-12 items-center justify-center space-x-2 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 px-8 text-base font-bold text-white shadow-xl shadow-indigo-600/10 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer border border-indigo-600/10"
            >
              <span>Get Started Now</span>
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Feature Bento Grid */}
        <div className="mx-auto mt-28 max-w-5xl sm:mt-36">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-start rounded-3xl p-8 bg-white border border-slate-100 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-slate-200/80 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mb-6">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">ATS Match Scanning</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Scan your resume formatting, action words, and structure. Receive a real-time matching score calibrated for modern recruitment tracking systems.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-start rounded-3xl p-8 bg-white border border-slate-100 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-slate-200/80 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 mb-6">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">50 Target Firm Blueprints</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Navigate the interview loops and sample screening questions from 50 target companies. Flip cards to reveal hints and strategies.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-start rounded-3xl p-8 bg-white border border-slate-100 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-slate-200/80 transition-all duration-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mb-6">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Interactive Skills Hub</h3>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Address missing skills seamlessly. Instantly access modular custom timelines, curated documentation, and external sandbox gateways.
              </p>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}
