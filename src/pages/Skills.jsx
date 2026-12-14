import { useState } from "react";
import { motion as Motion } from "framer-motion";

const SKILLS = [
  { name: "JavaScript", icon: "/images/js.png", category: "Frontend" },
  { name: "HTML5", icon: "/images/html-5.png", category: "Frontend" },
  { name: "CSS3", icon: "/images/css.png", category: "Frontend" },
  { name: "React JS", icon: "/images/react.png", category: "Frontend" },
  { name: "Tailwind CSS", icon: "/images/tailwind.png", category: "Frontend" },
  { name: "Node.js", icon: "/images/nodeJS.png", category: "Backend & DB" },
  { name: "Express", icon: "/images/express.png", category: "Backend & DB" },
  { name: "MongoDB", icon: "/images/mongodb.png", category: "Backend & DB" },
  { name: "MySQL", icon: "/images/mySql.png", category: "Backend & DB" },
  { name: "Python", icon: "/images/python.png", category: "Tools & Languages" },
  { name: "Git", icon: "/images/git.png", category: "Tools & Languages" },
  { name: "Postman", icon: "/images/postman.png", category: "Tools & Languages" },
];

const CATEGORIES = ["All", "Frontend", "Backend & DB", "Tools & Languages"];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <Motion.section
      id="skills"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.15 }}
      className="scroll-mt-24"
    >
      {/* Header & Filter Tabs */}
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            03 / Tech Stack
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skills &amp;{" "}
            <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            The languages, frameworks, databases, and tools I work with.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/50"
                    : "border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Skills Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filteredSkills.map((skill) => (
          <Motion.div
            layout
            key={skill.name}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-sky-500/[0.07] hover:shadow-lg hover:shadow-sky-500/10"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] p-2.5 transition-transform duration-300 group-hover:scale-110">
              <img
                src={skill.icon}
                alt={skill.name}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-display text-sm font-medium text-slate-200 group-hover:text-white">
                {skill.name}
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-500">{skill.category}</p>
            </div>
          </Motion.div>
        ))}
      </div>
    </Motion.section>
  );
};

export default Skills;
