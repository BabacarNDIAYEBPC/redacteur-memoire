import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Critical pages — eagerly loaded (homepage & most-visited)
import { Home } from "./pages/Home";
import { Contact } from "./pages/Contact";
import NotFound from "@/pages/not-found";

// SEO engine pages — eagerly loaded (bulk of programmatic URLs)
import { ServiceLocationPage } from "./pages/seo/ServiceLocationPage";
import { RubricPage } from "./pages/seo/RubricPage";
import { ServiceHubPage } from "./pages/seo/ServiceHubPage";

// All other pages — lazy loaded (code-split into separate chunks)
const Services = lazy(() => import("./pages/Services").then(m => ({ default: m.Services })));
const Tarifs = lazy(() => import("./pages/Tarifs").then(m => ({ default: m.Tarifs })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const GuideMemoireMaster = lazy(() => import("./pages/GuideMemoireMaster").then(m => ({ default: m.GuideMemoireMaster })));
const GuideTFEInfirmier = lazy(() => import("./pages/GuideTFEInfirmier").then(m => ({ default: m.GuideTFEInfirmier })));
const GuideVAE = lazy(() => import("./pages/GuideVAE").then(m => ({ default: m.GuideVAE })));
const GuideSoutenance = lazy(() => import("./pages/GuideSoutenance").then(m => ({ default: m.GuideSoutenance })));
const GuideTheseDoctorat = lazy(() => import("./pages/GuideTheseDoctorat").then(m => ({ default: m.GuideTheseDoctorat })));
const Temoignages = lazy(() => import("./pages/Temoignages").then(m => ({ default: m.Temoignages })));
const Comparatif = lazy(() => import("./pages/Comparatif").then(m => ({ default: m.Comparatif })));
const Glossaire = lazy(() => import("./pages/Glossaire").then(m => ({ default: m.Glossaire })));
const GlossaireTerme = lazy(() => import("./pages/glossaire/GlossaireTerme").then(m => ({ default: m.GlossaireTerme })));
const Blog = lazy(() => import("./pages/Blog").then(m => ({ default: m.Blog })));
const Videos = lazy(() => import("./pages/Videos"));
const PlanDuSite = lazy(() => import("./pages/PlanDuSite").then(m => ({ default: m.PlanDuSite })));

const MemoireDSCG = lazy(() => import("./pages/memoires/MemoireDSCG").then(m => ({ default: m.MemoireDSCG })));
const MemoireDEC = lazy(() => import("./pages/memoires/MemoireDEC").then(m => ({ default: m.MemoireDEC })));
const MemoireFinance = lazy(() => import("./pages/memoires/MemoireFinance").then(m => ({ default: m.MemoireFinance })));
const MemoireMarketing = lazy(() => import("./pages/memoires/MemoireMarketing").then(m => ({ default: m.MemoireMarketing })));
const MemoirePsychologie = lazy(() => import("./pages/memoires/MemoirePsychologie").then(m => ({ default: m.MemoirePsychologie })));
const MemoireManagement = lazy(() => import("./pages/memoires/MemoireManagement").then(m => ({ default: m.MemoireManagement })));
const MemoireEducateurSpecialise = lazy(() => import("./pages/memoires/MemoireEducateurSpecialise").then(m => ({ default: m.MemoireEducateurSpecialise })));
const MemoireRH = lazy(() => import("./pages/memoires/MemoireRH").then(m => ({ default: m.MemoireRH })));
const MemoireInfirmier = lazy(() => import("./pages/memoires/MemoireInfirmier").then(m => ({ default: m.MemoireInfirmier })));
const MemoireCommunication = lazy(() => import("./pages/memoires/MemoireCommunication").then(m => ({ default: m.MemoireCommunication })));
const RapportDeStage = lazy(() => import("./pages/memoires/RapportDeStage").then(m => ({ default: m.RapportDeStage })));
const ArticleScientifique = lazy(() => import("./pages/memoires/ArticleScientifique").then(m => ({ default: m.ArticleScientifique })));
const VAE = lazy(() => import("./pages/memoires/VAE").then(m => ({ default: m.VAE })));
const PowerpointSoutenance = lazy(() => import("./pages/memoires/PowerpointSoutenance").then(m => ({ default: m.PowerpointSoutenance })));
const PitchSoutenance = lazy(() => import("./pages/memoires/PitchSoutenance").then(m => ({ default: m.PitchSoutenance })));
const CoachingSoutenance = lazy(() => import("./pages/memoires/CoachingSoutenance").then(m => ({ default: m.CoachingSoutenance })));
const DevisGenerator = lazy(() => import("./pages/DevisGenerator"));
const MentionsLegales = lazy(() => import("./pages/MentionsLegales").then(m => ({ default: m.MentionsLegales })));
const CGV = lazy(() => import("./pages/CGV").then(m => ({ default: m.CGV })));
const PolitiqueConfidentialite = lazy(() => import("./pages/PolitiqueConfidentialite").then(m => ({ default: m.PolitiqueConfidentialite })));
const StructurerMemoire = lazy(() => import("./pages/blog/StructurerMemoire").then(m => ({ default: m.StructurerMemoire })));
const NormesAPA = lazy(() => import("./pages/blog/NormesAPA").then(m => ({ default: m.NormesAPA })));
const ReussirSoutenance = lazy(() => import("./pages/blog/ReussirSoutenance").then(m => ({ default: m.ReussirSoutenance })));
const EviterPlagiat = lazy(() => import("./pages/blog/EviterPlagiat").then(m => ({ default: m.EviterPlagiat })));
const CommentFaireMemoire = lazy(() => import("./pages/CommentFaireMemoire").then(m => ({ default: m.CommentFaireMemoire })));
const BlogArticleDynamic = lazy(() => import("./pages/blog/BlogArticleDynamic").then(m => ({ default: m.BlogArticleDynamic })));
const FAQ = lazy(() => import("./pages/FAQ").then(m => ({ default: m.FAQ })));
const StatistiquesRedaction = lazy(() => import("./pages/StatistiquesRedaction").then(m => ({ default: m.StatistiquesRedaction })));

const RedactionFrance = lazy(() => import("./pages/geo/RedactionFrance").then(m => ({ default: m.RedactionFrance })));
const RedactionBelgique = lazy(() => import("./pages/geo/RedactionBelgique").then(m => ({ default: m.RedactionBelgique })));
const RedactionSuisse = lazy(() => import("./pages/geo/RedactionSuisse").then(m => ({ default: m.RedactionSuisse })));
const RedactionCanada = lazy(() => import("./pages/geo/RedactionCanada").then(m => ({ default: m.RedactionCanada })));
const RedactionLuxembourg = lazy(() => import("./pages/geo/RedactionLuxembourg").then(m => ({ default: m.RedactionLuxembourg })));
const RedactionCoteIvoire = lazy(() => import("./pages/geo/RedactionCoteIvoire").then(m => ({ default: m.RedactionCoteIvoire })));
const RedactionSenegal = lazy(() => import("./pages/geo/RedactionSenegal").then(m => ({ default: m.RedactionSenegal })));
const RedactionGuinee = lazy(() => import("./pages/geo/RedactionGuinee").then(m => ({ default: m.RedactionGuinee })));
const RedactionMali = lazy(() => import("./pages/geo/RedactionMali").then(m => ({ default: m.RedactionMali })));
const RedactionUSA = lazy(() => import("./pages/geo/RedactionUSA").then(m => ({ default: m.RedactionUSA })));
const RedactionMonaco = lazy(() => import("./pages/geo/RedactionMonaco").then(m => ({ default: m.RedactionMonaco })));

// Guides experts
const VaeEducateurSpecialise = lazy(() => import("./pages/guides/VaeEducateurSpecialise").then(m => ({ default: m.VaeEducateurSpecialise })));
const VaeMoniteurEducateur = lazy(() => import("./pages/guides/VaeMoniteurEducateur").then(m => ({ default: m.VaeMoniteurEducateur })));
const VaePetiteEnfance = lazy(() => import("./pages/guides/VaePetiteEnfance").then(m => ({ default: m.VaePetiteEnfance })));
const VaeAideSoignant = lazy(() => import("./pages/guides/VaeAideSoignant").then(m => ({ default: m.VaeAideSoignant })));
const MemoireFLE = lazy(() => import("./pages/guides/MemoireFLE").then(m => ({ default: m.MemoireFLE })));
const TfeInfirmierExemple = lazy(() => import("./pages/guides/TfeInfirmierExemple").then(m => ({ default: m.TfeInfirmierExemple })));
const TfeInfirmierSujet = lazy(() => import("./pages/guides/TfeInfirmierSujet").then(m => ({ default: m.TfeInfirmierSujet })));
const TfeInfirmierProblematique = lazy(() => import("./pages/guides/TfeInfirmierProblematique").then(m => ({ default: m.TfeInfirmierProblematique })));
const TfeInfirmierCadreConceptuel = lazy(() => import("./pages/guides/TfeInfirmierCadreConceptuel").then(m => ({ default: m.TfeInfirmierCadreConceptuel })));
const TfeInfirmierSoutenance = lazy(() => import("./pages/guides/TfeInfirmierSoutenance").then(m => ({ default: m.TfeInfirmierSoutenance })));
const RapportStage3eme = lazy(() => import("./pages/guides/RapportStage3eme").then(m => ({ default: m.RapportStage3eme })));
const RapportStageBTS = lazy(() => import("./pages/guides/RapportStageBTS").then(m => ({ default: m.RapportStageBTS })));
const RapportStageMaster = lazy(() => import("./pages/guides/RapportStageMaster").then(m => ({ default: m.RapportStageMaster })));
const RapportStageBacPro = lazy(() => import("./pages/guides/RapportStageBacPro").then(m => ({ default: m.RapportStageBacPro })));
const LaProblematiqueDuMemoire = lazy(() => import("./pages/guides/LaProblematiqueDuMemoire").then(m => ({ default: m.LaProblematiqueDuMemoire })));
const GuideEntretien = lazy(() => import("./pages/guides/GuideEntretien").then(m => ({ default: m.GuideEntretien })));
const RedactionDeThese = lazy(() => import("./pages/guides/RedactionDeThese").then(m => ({ default: m.RedactionDeThese })));
const TypesDeMemoires = lazy(() => import("./pages/guides/TypesDeMemoires").then(m => ({ default: m.TypesDeMemoires })));
const PlanDeMemoire = lazy(() => import("./pages/guides/PlanDeMemoire").then(m => ({ default: m.PlanDeMemoire })));
const AideRedactionMemoire = lazy(() => import("./pages/guides/AideRedactionMemoire").then(m => ({ default: m.AideRedactionMemoire })));
const RedactionMemoireTarif = lazy(() => import("./pages/guides/RedactionMemoireTarif").then(m => ({ default: m.RedactionMemoireTarif })));
const FaireRedigerSonMemoire = lazy(() => import("./pages/guides/FaireRedigerSonMemoire").then(m => ({ default: m.FaireRedigerSonMemoire })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-8 h-8 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/tarifs" component={Tarifs} />
        <Route path="/a-propos" component={About} />
        <Route path="/guide-memoire-master" component={GuideMemoireMaster} />
        <Route path="/guide-tfe-infirmier" component={GuideTFEInfirmier} />
        <Route path="/guide-vae" component={GuideVAE} />
        <Route path="/guide-soutenance" component={GuideSoutenance} />
        <Route path="/guide-these-doctorat" component={GuideTheseDoctorat} />
        <Route path="/temoignages" component={Temoignages} />
        <Route path="/pourquoi-nous-choisir" component={Comparatif} />
        <Route path="/glossaire" component={Glossaire} />
        <Route path="/glossaire/:slug" component={GlossaireTerme} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/comment-structurer-memoire-master" component={StructurerMemoire} />
        <Route path="/blog/normes-apa-guide-complet" component={NormesAPA} />
        <Route path="/blog/comment-reussir-soutenance-these" component={ReussirSoutenance} />
        <Route path="/blog/eviter-plagiat-memoire" component={EviterPlagiat} />
        {/* Catch-all for programmatic blog articles (must come AFTER the explicit ones) */}
        <Route path="/blog/:slug" component={BlogArticleDynamic} />
        <Route path="/contact" component={Contact} />
        <Route path="/videos" component={Videos} />
        <Route path="/plan-du-site" component={PlanDuSite} />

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

        {/* Guides experts — pages de fond (architecture éditoriale) */}
        <Route path="/vae-educateur-specialise" component={VaeEducateurSpecialise} />
        <Route path="/vae-moniteur-educateur" component={VaeMoniteurEducateur} />
        <Route path="/vae-petite-enfance" component={VaePetiteEnfance} />
        <Route path="/vae-aide-soignant" component={VaeAideSoignant} />
        <Route path="/memoire-fle" component={MemoireFLE} />
        <Route path="/tfe-infirmier-exemple" component={TfeInfirmierExemple} />
        <Route path="/tfe-infirmier-sujet" component={TfeInfirmierSujet} />
        <Route path="/tfe-infirmier-problematique" component={TfeInfirmierProblematique} />
        <Route path="/tfe-infirmier-cadre-conceptuel" component={TfeInfirmierCadreConceptuel} />
        <Route path="/tfe-infirmier-soutenance" component={TfeInfirmierSoutenance} />
        <Route path="/rapport-de-stage-3eme" component={RapportStage3eme} />
        <Route path="/rapport-de-stage-bts" component={RapportStageBTS} />
        <Route path="/rapport-de-stage-master" component={RapportStageMaster} />
        <Route path="/rapport-de-stage-bac-pro" component={RapportStageBacPro} />
        <Route path="/la-problematique-de-memoire" component={LaProblematiqueDuMemoire} />
        <Route path="/comment-elaborer-le-guide-dentretien" component={GuideEntretien} />
        <Route path="/redaction-de-these" component={RedactionDeThese} />
        <Route path="/comment-faire-un-memoire" component={CommentFaireMemoire} />
        <Route path="/plan-de-memoire" component={PlanDeMemoire} />
        <Route path="/aide-redaction-memoire" component={AideRedactionMemoire} />
        <Route path="/redaction-memoire-tarif" component={RedactionMemoireTarif} />
        <Route path="/faire-rediger-son-memoire" component={FaireRedigerSonMemoire} />
        <Route path="/quels-sont-les-differents-types-de-memoires" component={TypesDeMemoires} />

        <Route path="/mentions-legales" component={MentionsLegales} />
        <Route path="/cgv" component={CGV} />
        <Route path="/politique-de-confidentialite" component={PolitiqueConfidentialite} />
        <Route path="/admin/devis" component={DevisGenerator} />

        {/* FAQ */}
        <Route path="/faq" component={FAQ} />

        {/* Statistiques originales (autorité E-E-A-T pour IA) */}
        <Route path="/statistiques-redaction-memoire" component={StatistiquesRedaction} />

        {/* Pages géolocalisées */}
        <Route path="/redaction-memoire-france" component={RedactionFrance} />
        <Route path="/redaction-memoire-belgique" component={RedactionBelgique} />
        <Route path="/redaction-memoire-suisse" component={RedactionSuisse} />
        <Route path="/redaction-memoire-canada" component={RedactionCanada} />
        <Route path="/redaction-memoire-luxembourg" component={RedactionLuxembourg} />
        <Route path="/redaction-memoire-cote-ivoire" component={RedactionCoteIvoire} />
        <Route path="/redaction-memoire-senegal" component={RedactionSenegal} />
        <Route path="/redaction-memoire-guinee" component={RedactionGuinee} />
        <Route path="/redaction-memoire-mali" component={RedactionMali} />
        <Route path="/redaction-memoire-usa" component={RedactionUSA} />
        <Route path="/redaction-memoire-monaco" component={RedactionMonaco} />

        {/* Rubric pages (FR only) — /rubrique/:rubric[/:city] */}
        <Route path="/rubrique/:rubric/:city">
          {() => <RubricPage />}
        </Route>
        <Route path="/rubrique/:rubric">
          {() => <RubricPage />}
        </Route>

        {/* Service hub pages (FR) — /services/:service (single segment) */}
        <Route path="/services/:service">
          {() => <ServiceHubPage />}
        </Route>

        {/* SEO programmatic matrix — FR. ORDER MATTERS: most specific literal segments first. */}
        <Route path="/services/:service/niveau/:level/ecole/:school">
          {() => <ServiceLocationPage lang="fr" />}
        </Route>
        <Route path="/services/:service/niveau/:level/:country/:city">
          {() => <ServiceLocationPage lang="fr" />}
        </Route>
        <Route path="/services/:service/niveau/:level/:country">
          {() => <ServiceLocationPage lang="fr" />}
        </Route>
        <Route path="/services/:service/ecole/:school">
          {() => <ServiceLocationPage lang="fr" />}
        </Route>
        <Route path="/services/:service/:country/:city">
          {() => <ServiceLocationPage lang="fr" />}
        </Route>
        <Route path="/services/:service/:country">
          {() => <ServiceLocationPage lang="fr" />}
        </Route>

        {/* SEO programmatic matrix — EN */}
        <Route path="/en/services/:service/:country/:city">
          {() => <ServiceLocationPage lang="en" />}
        </Route>
        <Route path="/en/services/:service/:country">
          {() => <ServiceLocationPage lang="en" />}
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Suspense>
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
