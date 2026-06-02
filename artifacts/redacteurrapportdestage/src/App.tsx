import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Home } from "./pages/Home";
import { Layout } from "./components/Layout";

const Devis = lazy(() => import("./pages/Devis").then(m => ({ default: m.Devis })));
const Services = lazy(() => import("./pages/Services").then(m => ({ default: m.Services })));
const FAQ = lazy(() => import("./pages/FAQ").then(m => ({ default: m.FAQ })));
const APropos = lazy(() => import("./pages/APropos").then(m => ({ default: m.APropos })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));
const CGV = lazy(() => import("./pages/CGV").then(m => ({ default: m.CGV })));
const MentionsLegales = lazy(() => import("./pages/MentionsLegales").then(m => ({ default: m.MentionsLegales })));
const PolitiqueConfidentialite = lazy(() => import("./pages/PolitiqueConfidentialite").then(m => ({ default: m.PolitiqueConfidentialite })));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-8 h-8 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/devis" element={<Devis />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/cgv" element={<CGV />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
