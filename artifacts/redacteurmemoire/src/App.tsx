import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Tarifs } from "./pages/Tarifs";
import { About } from "./pages/About";
import { Blog } from "./pages/Blog";
import { Contact } from "./pages/Contact";
import NotFound from "@/pages/not-found";

import { MemoireDSCG } from "./pages/memoires/MemoireDSCG";
import { MemoireDEC } from "./pages/memoires/MemoireDEC";
import { MemoireFinance } from "./pages/memoires/MemoireFinance";
import { MemoireMarketing } from "./pages/memoires/MemoireMarketing";
import { MemoirePsychologie } from "./pages/memoires/MemoirePsychologie";
import { MemoireManagement } from "./pages/memoires/MemoireManagement";
import { MemoireEducateurSpecialise } from "./pages/memoires/MemoireEducateurSpecialise";
import { MemoireRH } from "./pages/memoires/MemoireRH";
import { MemoireInfirmier } from "./pages/memoires/MemoireInfirmier";
import { MemoireCommunication } from "./pages/memoires/MemoireCommunication";
import { RapportDeStage } from "./pages/memoires/RapportDeStage";
import { ArticleScientifique } from "./pages/memoires/ArticleScientifique";
import { VAE } from "./pages/memoires/VAE";
import { PowerpointSoutenance } from "./pages/memoires/PowerpointSoutenance";
import { PitchSoutenance } from "./pages/memoires/PitchSoutenance";
import { CoachingSoutenance } from "./pages/memoires/CoachingSoutenance";
import DevisGenerator from "./pages/DevisGenerator";
import { MentionsLegales } from "./pages/MentionsLegales";
import { CGV } from "./pages/CGV";
import { PolitiqueConfidentialite } from "./pages/PolitiqueConfidentialite";
import { StructurerMemoire } from "./pages/blog/StructurerMemoire";
import { NormesAPA } from "./pages/blog/NormesAPA";
import { ReussirSoutenance } from "./pages/blog/ReussirSoutenance";
import { EviterPlagiat } from "./pages/blog/EviterPlagiat";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      <Route path="/tarifs" component={Tarifs} />
      <Route path="/a-propos" component={About} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/comment-structurer-memoire-master" component={StructurerMemoire} />
      <Route path="/blog/normes-apa-guide-complet" component={NormesAPA} />
      <Route path="/blog/comment-reussir-soutenance-these" component={ReussirSoutenance} />
      <Route path="/blog/eviter-plagiat-memoire" component={EviterPlagiat} />
      <Route path="/contact" component={Contact} />
      
      {/* Pages spécifiques mémoires */}
      <Route path="/memoire-dscg" component={MemoireDSCG} />
      <Route path="/memoire-dec" component={MemoireDEC} />
      <Route path="/memoire-finance" component={MemoireFinance} />
      <Route path="/memoire-marketing" component={MemoireMarketing} />
      <Route path="/memoire-psychologie" component={MemoirePsychologie} />
      <Route path="/memoire-management" component={MemoireManagement} />
      <Route path="/memoire-educateur-specialise" component={MemoireEducateurSpecialise} />
      <Route path="/memoire-rh" component={MemoireRH} />
      <Route path="/tfe-infirmier" component={MemoireInfirmier} />
      <Route path="/memoire-communication" component={MemoireCommunication} />
      <Route path="/rapport-de-stage" component={RapportDeStage} />
      <Route path="/article-scientifique" component={ArticleScientifique} />
      <Route path="/vae" component={VAE} />
      <Route path="/powerpoint-soutenance" component={PowerpointSoutenance} />
      <Route path="/pitch-soutenance" component={PitchSoutenance} />
      <Route path="/coaching-soutenance" component={CoachingSoutenance} />
      <Route path="/mentions-legales" component={MentionsLegales} />
      <Route path="/cgv" component={CGV} />
      <Route path="/politique-de-confidentialite" component={PolitiqueConfidentialite} />
      <Route path="/admin/devis" component={DevisGenerator} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
