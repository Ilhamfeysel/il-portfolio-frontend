
import { lazy, Suspense, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AnimatedBackground from "./components/AnimatedBackground";
import BackToTop from "./components/BackToTop";
import CVRequestModal from "./components/CVRequestModal";
import ScrollToSection from "./components/ScrollToSection";
import HomePage from "./pages/HomePage";
import ProjectDetails from "./pages/ProjectDetails";

const DeveloperResearch = lazy(
  () => import("./pages/DeveloperResearch")
);

function App() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  return (
    <>
      <ScrollToSection />

      <AnimatedBackground />

      <Navbar
        onOpenCVModal={() => setIsCVModalOpen(true)}
      />

      <main>
        <Suspense fallback={<p>Loading...</p>}>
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
