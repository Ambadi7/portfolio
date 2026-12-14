import { motion as Motion } from "framer-motion";
import CodeLoading from "./CodeLoading";

const Loading_Screen = () => {
  return (
    <Motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060913] px-6"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/15 blur-3xl" />
      </div>
      <CodeLoading />
    </Motion.div>
  );
};

export default Loading_Screen;
