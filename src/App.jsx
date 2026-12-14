import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Loading_Screen from "./components/Loading_Screen";
import MainContent from "./components/MainContent";

function App() {
  const [loaded, setLoaded] = useState(true);

  useEffect(() => {
    const loadedTimer = setTimeout(() => {
      setLoaded(false);
    }, 1150);

    return () => clearTimeout(loadedTimer);
  }, []);

  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <AnimatePresence mode="wait">
        {loaded ? (
          <Loading_Screen key="loader" />
        ) : (
          <MainContent key="main" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
