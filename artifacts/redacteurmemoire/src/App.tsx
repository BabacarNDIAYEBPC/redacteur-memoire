import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Tarifs } from "./pages/Tarifs";
import { About } from "./pages/About";
import { GuideMemoireMaster } from "./pages/GuideMemoireMaster";
import { GuideTFEInfirmier } from "./pages/GuideTFEInfirmier";
import { GuideVAE } from "./pages/GuideVAE";
import { GuideSoutenance } from "./pages/GuideSoutenance";
import { GuideTheseDoctorat } from "./pages/GuideTheseDoctorat";
import { Temoignages } from "./pages/Temoignages";
import { Comparatif } from "./pages/Comparatif";
import { Glossaire } from "./pages/Glossaire";
import { GlossaireTerme } from "./pages/glossaire/GlossaireTerme";
import { Blog } from "./pages/Blog";
import { Contact } from "./pages/Contact";
import Videos from "./pages/Videos";
import { PlanDuSite } from "./pages/PlanDuSite";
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
import { BlogArticleDynamic } from "./pages/blog/BlogArticleDynamic";
import { FAQ } from "./pages/FAQ";
import { StatistiquesRedaction } from "./pages/StatistiquesRedaction";
import { RedactionFrance } from "./pages/geo/RedactionFrance";
import { RedactionBelgique } from "./pages/geo/RedactionBelgique";
import { RedactionSuisse } from "./pages/geo/RedactionSuisse";
import { RedactionCanada } from "./pages/geo/RedactionCanada";
import { RedactionLuxembourg } from "./pages/geo/RedactionLuxembourg";
import { RedactionCoteIvoire } from "./pages/geo/RedactionCoteIvoire";
import { RedactionSenegal } from "./pages/geo/RedactionSenegal";
import { RedactionGuinee } from "./pages/geo/RedactionGuinee";
import { RedactionMali } from "./pages/geo/RedactionMali";
import { RedactionUSA } from "./pages/geo/RedactionUSA";
import { RedactionMonaco } from "./pages/geo/RedactionMonaco";
import { ServiceLocationPage } from "./pages/seo/ServiceLocationPage";
import { RubricPage } from "./pages/seo/RubricPage";
import { ServiceHubPage } from "./pages/seo/ServiceHubPage";

// Guides experts (pages de fond éditoriales)
import { VaeEducateurSpecialise } from "./pages/guides/VaeEducateurSpecialise";
import { VaeMoniteurEducateur } from "./pages/guides/VaeMoniteurEducateur";
import { VaePetiteEnfance } from "./pages/guides/VaePetiteEnfance";
import { VaeAideSoignant } from "./pages/guides/VaeAideSoignant";
import { MemoireFLE } from "./pages/guides/MemoireFLE";
import { TfeInfirmierExemple } from "./pages/guides/TfeInfirmierExemple";
import { TfeInfirmierSujet } from "./pages/guides/TfeInfirmierSujet";
import { TfeInfirmierProblematique } from "./pages/guides/TfeInfirmierProblematique";
import { TfeInfirmierCadreConceptuel } from "./pages/guides/TfeInfirmierCadreConceptuel";
import { TfeInfirmierSoutenance } from "./pages/guides/TfeInfirmierSoutenance";
import { RapportStage3eme } from "./pages/guides/RapportStage3eme";
import { RapportStageBTS } from "./pages/guides/RapportStageBTS";
import { RapportStageMaster } from "./pages/guides/RapportStageMaster";
import { RapportStageBacPro } from "./pages/guides/RapportStageBacPro";
import { LaProblematiqueDuMemoire } from "./pages/guides/LaProblematiqueDuMemoire";
import { GuideEntretien } from "./pages/guides/GuideEntretien";
import { RedactionDeThese } from "./pages/guides/RedactionDeThese";
import { TypesDeMemoires } from "./pages/guides/TypesDeMemoires";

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
      {/* Catch-all for programmatic blog articles (must come AFTER the 4 explicit ones) */}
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
