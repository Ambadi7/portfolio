import { motion as Motion } from "framer-motion";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";

const HIGHLIGHTS = [
  {
    icon: SchoolOutlinedIcon,
    title: "Computer Engineering",
    badge: "CGPA 7.7",
    description:
      "Diploma in Computer Engineering with hands-on foundations in programming, databases, and software design.",
  },
  {
    icon: LayersOutlinedIcon,
    title: "Fullstack Development",
    badge: "Active Track",
    description:
      "Pursuing intensive Fullstack training across React, Node.js, Express, MongoDB, MySQL, and Python.",
  },
  {
    icon: RocketLaunchOutlinedIcon,
    title: "Engineering Mindset",
    badge: "Impact Driven",
    description:
      "Focused on writing maintainable code and turning complex ideas into fast, intuitive user experiences.",
  },
];

const About = () => {
  return (
    <Motion.section
      id="about"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="scroll-mt-24"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col items-start gap-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
          01 / Background
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          About{" "}
          <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
            Me
          </span>
        </h2>
      </div>

      {/* Bento Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Narrative Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
          <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7">
            <p>
              Hello! I&apos;m <span className="font-semibold text-white">Ambadi K R</span>, a
              passionate Software Engineer with a strong foundation in computer
              engineering. I completed my diploma in Computer Engineering with a
              CGPA of <span className="font-medium text-sky-300">7.7</span>, and I&apos;m
              constantly striving to learn and grow in the ever-evolving world of
              technology.
            </p>
            <p>
              Currently, I&apos;m pursuing a{" "}
              <span className="font-medium text-white">Fullstack Development</span>{" "}
              course to sharpen both my frontend craftsmanship and backend
              architecture skills.
            </p>
            <p>
              Through my academic journey and personal projects, I&apos;ve gained
              practical experience in modern web technologies, REST APIs, and
              software engineering principles. My goal is to bridge cutting-edge
              technology and real-world needs by building robust, scalable, and
              user-friendly applications.
            </p>
            <p className="text-slate-400">
              Feel free to explore my projects below and reach out if you&apos;d like
              to collaborate. Let&apos;s build something great together!
            </p>
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {HIGHLIGHTS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-sky-400/40 hover:bg-white/[0.05]"
              >
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-400 transition group-hover:bg-sky-400/20">
                      <IconComponent sx={{ fontSize: 20 }} />
                    </span>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                    {item.badge}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Motion.section>
  );
};

export default About;
