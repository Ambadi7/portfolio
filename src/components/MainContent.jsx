import { motion as Motion } from "framer-motion";
import Navbar from "./Navbar";
import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import Skills from "../pages/Skills";
import Contact from "../pages/Contact";
import Footer from "./Footer";

const MainContent = () => {
  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative min-h-screen overflow-x-hidden bg-[#060913] text-slate-100"
    >
      {/* Ambient Background Layers */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 opacity-40" />
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-sky-500/12 blur-[120px]" />
        <div className="absolute -right-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-indigo-500/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <Navbar />

      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-20 pt-24 sm:px-6 md:gap-32 md:pt-28 lg:px-8">
        <Home />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </Motion.div>
  );
};

export default MainContent;
