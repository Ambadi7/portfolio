import { motion as Motion } from "framer-motion";

const CodeLoading = () => {
  return (
    <div className="relative flex flex-col items-center gap-6">
      <Motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-sky-500/10 backdrop-blur-xl"
      >
        <img
          src="/images/loadingLogo.webp"
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
          alt="Ambadi Logo"
          loading="eager"
        />
      </Motion.div>

      <div className="flex flex-col items-center gap-3">
        <p className="font-mono text-sm tracking-widest text-slate-300">
          <span className="text-sky-400">&lt;/&gt;</span> AMBADI K R
        </p>

        {/* Sleek progress bar */}
        <div className="h-1 w-44 overflow-hidden rounded-full bg-white/10">
          <Motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.95, ease: "easeInOut" }}
            className="h-full w-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400"
          />
        </div>
      </div>
    </div>
  );
};

export default CodeLoading;
