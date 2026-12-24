import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import SiteBackground from "./components/SiteBackground";
import Home from "./pages/Home";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ResearchPage = lazy(() => import("./pages/ResearchPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const StackPage = lazy(() => import("./pages/StackPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-void font-sans text-ink antialiased overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#04121a]"
        >
          Skip to content
        </a>
        <SiteBackground />
        <Navbar />

        <main id="main" className="relative z-10">
          <Suspense
            fallback={
              <div className="flex min-h-[50vh] items-center justify-center font-mono text-xs tracking-widest text-faint">
                Loading…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/stack" element={<StackPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
