import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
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
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/devis" component={Devis} />
            <Route path="/contact" component={Contact} />
            <Route path="/faq" component={FAQ} />
            <Route path="/a-propos" component={APropos} />
            <Route path="/cgv" component={CGV} />
            <Route path="/mentions-legales" component={MentionsLegales} />
            <Route path="/politique-de-confidentialite" component={PolitiqueConfidentialite} />
          </Switch>
        </Suspense>
      </Layout>
    </WouterRouter>
  );
}

export default App;
