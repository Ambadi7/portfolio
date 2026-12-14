import { motion as Motion } from "framer-motion";
import { Data } from "../data/Data";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import BuildCircleOutlinedIcon from "@mui/icons-material/BuildCircleOutlined";

const Projects = () => {
  return (
    <Motion.section
      id="projects"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.1 }}
      className="scroll-mt-24"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            02 / Portfolio
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-400">
          A selection of fullstack applications, API integrations, and responsive
          UI builds.
        </p>
      </div>

      {/* Responsive Project Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Data.map((item, idx) => {
          const isInProgress = !item.liveLink;

          return (
            <Motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-xl hover:shadow-sky-500/10"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.projectName}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent" />

                {/* Status Badge */}
                <div className="absolute right-3 top-3">
                  {isInProgress ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-950/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-md">
                      <BuildCircleOutlinedIcon sx={{ fontSize: 13 }} />
                      <span>In Progress</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-950/80 px-2.5 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>Live</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-sky-300">
                    {item.projectName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5">
                  {/* Tech Stack Chips */}
                  {item.tech && (
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Links */}
                  <div className="flex items-center gap-2.5 border-t border-white/10 pt-4">
                    {item.liveLink ? (
                      <a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/30 transition hover:bg-sky-500 hover:text-white"
                      >
                        <span>Live Demo</span>
                        <OpenInNewRoundedIcon sx={{ fontSize: 15 }} />
                      </a>
                    ) : (
                      <span className="inline-flex flex-1 cursor-default items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-xs font-medium text-slate-500">
                        <span>No Live Demo Yet</span>
                      </span>
                    )}

                    <a
                      href={item.gitHubRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                    >
                      <GitHubIcon sx={{ fontSize: 16 }} />
                      <span>Source Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </Motion.article>
          );
        })}
      </div>
    </Motion.section>
  );
};

export default Projects;
