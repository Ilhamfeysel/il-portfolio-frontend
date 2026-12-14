import { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AnimatedBackground from "./components/AnimatedBackground";
import BackToTop from "./components/BackToTop";
import CVRequestModal from "./components/CVRequestModal";
import ScrollToSection from "./components/ScrollToSection";
import HomePage from "./pages/HomePage";

const ProjectDetails = lazy(
  () => import("./pages/ProjectDetails")
);

const DeveloperResearch = lazy(
  () => import("./pages/DeveloperResearch")
);

function App() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  useEffect(() => {
    const navigation = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;

    if (
      navigation?.type === "reload" &&
      (window.location.pathname !== "/" || window.location.hash)
    ) {
      window.location.replace("/");
    }
  }, []);

  return (
    <>
      <AnimatedBackground />

      <Navbar
        onOpenCVModal={() => setIsCVModalOpen(true)}
      />

      <main>
        <Suspense fallback={<p role="status">Loading...</p>}>
          <ScrollToSection />

          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/projects/:slug"
              element={<ProjectDetails />}
            />

            <Route
              path="/developer-research"
              element={<DeveloperResearch />}
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </Suspense>
      </main>

      <BackToTop />

      <CVRequestModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
      />
    </>
  );
}

export default App;