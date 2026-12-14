import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";

const ROLES = [
  "Software Developer",
  "Fullstack Engineer",
  "MERN Stack Builder",
];

const Home = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="scroll-mt-24 py-4 sm:py-8 lg:py-12"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Content */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
        >
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1.5 text-xs font-medium text-sky-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Available for Software Developer Roles</span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Ambadi K R
            </span>
          </h1>

          {/* Smooth Animated Role */}
          <div className="mt-4 flex h-10 items-center justify-center overflow-hidden sm:h-12 lg:justify-start">
            <AnimatePresence mode="wait">
              <Motion.p
                key={ROLES[roleIndex]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="font-mono text-lg font-medium text-slate-300 sm:text-2xl"
              >
                <span className="text-sky-400">&gt;_</span> {ROLES[roleIndex]}
              </Motion.p>
            </AnimatePresence>
          </div>

          {/* Summary */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Computer Engineering graduate crafting clean, responsive, and
            user-focused web applications across the modern JavaScript and
            Fullstack ecosystem.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex w-full flex-col items-center gap-3.5 sm:w-auto sm:flex-row">
            <a
              href="/resume.pdf"
              download="Ambadi_resume.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:shadow-sky-500/40 sm:w-auto"
            >
              <FileDownloadOutlinedIcon sx={{ fontSize: 19 }} />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/[0.08] hover:text-white sm:w-auto"
            >
              <span>Explore Projects</span>
              <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <a
              href="https://github.com/Ambadi7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300"
            >
              <GitHubIcon sx={{ fontSize: 20 }} />
            </a>
            <a
              href="https://www.linkedin.com/in/ambadi-k-r-5a855831b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300"
            >
              <LinkedInIcon sx={{ fontSize: 20 }} />
            </a>
            <a
              href="mailto:ambadikr7@gmail.com"
              aria-label="Send Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300"
            >
              <EmailIcon sx={{ fontSize: 20 }} />
            </a>
          </div>
        </Motion.div>

        {/* Right Portrait Visual */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[390px]">
            {/* Ambient Glow behind frame */}
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-purple-500/30 opacity-75 blur-2xl" />

            {/* Framed Portrait Card */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.02] p-2 shadow-2xl backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.35rem] bg-[#1e90e6]">
                <img
                  src="/images/home2.webp"
                  alt="Ambadi K R"
                  className="aspect-square w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
                />
              </div>

              {/* Bottom Caption Bar inside card */}
              <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b1121]/90 px-4 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-400/15 text-sky-400">
                    <CodeRoundedIcon sx={{ fontSize: 16 }} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Fullstack Focus</p>
                    <p className="text-[11px] text-slate-400">MERN &amp; Python</p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                  CGPA 7.7
                </span>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Home;
