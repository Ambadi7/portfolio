import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050711]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-display text-base font-semibold tracking-tight text-white">
            <span className="font-mono text-sky-400">&lt;/&gt;</span> Ambadi K R
          </span>
          <p className="text-xs text-slate-400">
            &copy; {currentYear} Ambadi K R. Crafted with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Ambadi7"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300"
          >
            <GitHubIcon sx={{ fontSize: 20 }} />
          </a>
          <a
            href="https://www.linkedin.com/in/ambadi-k-r-5a855831b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300"
          >
            <LinkedInIcon sx={{ fontSize: 20 }} />
          </a>
          <a
            href="mailto:ambadikr7@gmail.com"
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-sky-300"
          >
            <EmailIcon sx={{ fontSize: 20 }} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-10 items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-slate-300 transition hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
          >
            <KeyboardArrowUpRoundedIcon sx={{ fontSize: 18 }} />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
