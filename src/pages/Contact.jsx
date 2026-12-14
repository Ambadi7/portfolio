import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion as Motion } from "framer-motion";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";

const EMAIL_ADDRESS = "ambadikr7@gmail.com";

const Contact = () => {
  const form = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending || !form.current) return;

    setSending(true);
    setStatus(null);

    emailjs
      .sendForm("service_qbjugrz", "template_1gw4v7k", form.current, {
        publicKey: "QBWLNuMH0LXpxZA4H",
      })
      .then(
        () => {
          setStatus({
            type: "success",
            text: "Message sent successfully! I'll get back to you soon.",
          });
          e.target.reset();
        },
        () => {
          setStatus({
            type: "error",
            text: "Failed to send message. Please try again or email me directly.",
          });
        }
      )
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <Motion.section
      id="contact"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.15 }}
      className="scroll-mt-24"
    >
      {/* Section Header */}
      <div className="mb-10">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
          04 / Get In Touch
        </span>
        <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s{" "}
          <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
            Connect
          </span>
        </h2>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Info Column */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8 lg:col-span-5">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              Do you have a project to discuss?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Whether it&apos;s a fullstack web app, collaboration opportunity, or a
              software engineering role, my inbox is always open.
            </p>
          </div>

          <div className="space-y-3">
            {/* Email with Copy */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-sky-400/40">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex min-w-0 items-center gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                  <EmailIcon sx={{ fontSize: 20 }} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-slate-200">
                    {EMAIL_ADDRESS}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-white"
              >
                {copied ? (
                  <>
                    <CheckRoundedIcon sx={{ fontSize: 15 }} className="text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ambadi-k-r-5a855831b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-sky-400/40 hover:bg-white/[0.05]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                <LinkedInIcon sx={{ fontSize: 20 }} />
              </span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  LinkedIn
                </p>
                <p className="text-sm font-medium text-slate-200">Ambadi K R</p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/Ambadi7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-sky-400/40 hover:bg-white/[0.05]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                <GitHubIcon sx={{ fontSize: 20 }} />
              </span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                  GitHub
                </p>
                <p className="text-sm font-medium text-slate-200">@Ambadi7</p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
          <form ref={form} onSubmit={sendEmail} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-[#080d1a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#080d1a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080d1a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>

            {status && (
              <div
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                    : "border-rose-400/30 bg-rose-500/10 text-rose-300"
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:shadow-sky-500/40 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <span>{sending ? "Sending..." : "Send Message"}</span>
              <SendRoundedIcon sx={{ fontSize: 17 }} />
            </button>
          </form>
        </div>
      </div>
    </Motion.section>
  );
};

export default Contact;
