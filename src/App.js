import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Projects from "./Pages/Projects";
import Technologies from "./Pages/Technologies";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { personalDetails } from "./Details";

// Navigation key of each route, used for the browser tab title
const routeTitles = {
  "/about": "about",
  "/technologies": "technologies",
  "/projects": "projects",
  "/contact": "contact",
};

function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-dark-heading focus:shadow-lg"
    >
      {t("nav.skip")}
    </a>
  );
}

// Re-keyed on every route so each page plays its entrance transition
function AnimatedRoutes() {
  const location = useLocation();
  const { t } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    // Static route pages are served with a trailing slash (e.g. /about/)
    const key = routeTitles[location.pathname.replace(/(.)\/$/, "$1")];
    const base = `${personalDetails.name} | Full Stack Developer`;
    document.title = key ? `${t(`nav.${key}`)} — ${base}` : base;
  }, [location.pathname, t]);
  return (
    <div key={location.pathname} id="main" tabIndex={-1} className="page-in flex-1 focus:outline-none">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router basename={process.env.PUBLIC_URL} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="relative z-10 flex min-h-screen flex-col">
          <SkipLink />
          <Header />
          <AnimatedRoutes />
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}
export default App;
