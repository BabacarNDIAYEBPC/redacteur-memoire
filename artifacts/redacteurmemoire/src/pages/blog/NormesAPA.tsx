import { BlogArticleTemplate } from "./BlogArticleTemplate";

export function NormesAPA() {
  return (
    <BlogArticleTemplate
      slug="normes-apa-guide-complet"
      title="Les normes APA expliquées simplement : guide complet"
      metaTitle="Normes APA : Guide complet pour citer ses sources | Rédacteur Mémoire"
      metaDescription="Maîtrisez les normes APA 7e édition : citations dans le texte, bibliographie, références en ligne, livres, articles. Guide pratique avec exemples pour mémoire et thèse."
      date="28 septembre 2025"
      dateISO="2025-09-28"
      author="Rédacteur Mémoire"
      category="Règles Académiques"
      readTime="10 min de lecture"
      keywords={["normes APA", "citation APA", "bibliographie APA", "référence APA", "APA 7e édition", "citer ses sources", "normes bibliographiques", "citation mémoire", "référencement bibliographique", "format APA"]}
      imageUrl="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80"
      imageAlt="Bibliothèque universitaire avec livres et références académiques"
    >
      <p>
        Les <strong>normes APA</strong> (American Psychological Association) sont le standard de citation le plus utilisé dans les universités francophones, notamment en sciences sociales, psychologie, management, marketing et éducation. Ce guide vous explique tout ce que vous devez savoir pour <strong>citer correctement vos sources</strong> selon la 7e édition des normes APA.
      </p>

      <h2>1. Les citations dans le texte</h2>
      <p>
        Les normes APA utilisent le système <strong>auteur-date</strong>. Chaque citation dans le texte doit correspondre à une entrée complète dans la bibliographie.
      </p>

      <h3>Citation directe (mot pour mot)</h3>
      <p>
        Lorsque vous reprenez les mots exacts d'un auteur, placez-les entre guillemets et indiquez la page :
      </p>
      <ul>
        <li>Selon Dupont (2023), « la méthodologie qualitative permet d'explorer les phénomènes en profondeur » (p. 45).</li>
        <li>La recherche qualitative « permet d'explorer les phénomènes en profondeur » (Dupont, 2023, p. 45).</li>
      </ul>

      <h3>Citation indirecte (paraphrase)</h3>
      <p>
        Quand vous reformulez les idées d'un auteur avec vos propres mots, le numéro de page est recommandé mais pas obligatoire :
      </p>
      <ul>
        <li>Dupont (2023) soutient que l'approche qualitative offre une compréhension approfondie des phénomènes étudiés.</li>
        <li>L'approche qualitative offre une compréhension approfondie des phénomènes (Dupont, 2023).</li>
      </ul>

      <h3>Cas particuliers</h3>
      <ul>
        <li><strong>2 auteurs</strong> : (Martin & Bernard, 2022)</li>
        <li><strong>3 auteurs ou plus</strong> : (Martin et al., 2022)</li>
        <li><strong>Auteur inconnu</strong> : utilisez les premiers mots du titre entre guillemets</li>
        <li><strong>Plusieurs sources</strong> : classez par ordre alphabétique, séparées par un point-virgule (Bernard, 2021 ; Dupont, 2023 ; Martin, 2022)</li>
      </ul>

      <h2>2. La bibliographie (liste de références)</h2>
      <p>
        La bibliographie se place en fin de mémoire, avant les annexes. Les règles essentielles :
      </p>
      <ul>
        <li>Titre : <strong>« Références »</strong> (pas « Bibliographie »)</li>
        <li>Classement par <strong>ordre alphabétique</strong> du nom de famille du premier auteur</li>
        <li><strong>Retrait négatif</strong> (hanging indent) : la première ligne est alignée à gauche, les suivantes sont en retrait</li>
        <li>Interligne <strong>double</strong></li>
      </ul>

      <h3>Format pour un livre</h3>
      <p>
        Nom, Initiales. (Année). <em>Titre du livre en italique</em> (édition). Éditeur.
      </p>
      <p>
        <strong>Exemple :</strong> Dupont, J.-M. (2023). <em>Méthodologie de la recherche en sciences sociales</em> (3e éd.). Dunod.
      </p>

      <h3>Format pour un article de revue</h3>
      <p>
        Nom, Initiales. (Année). Titre de l'article. <em>Nom de la revue en italique, volume</em>(numéro), pages. https://doi.org/xxxxx
      </p>
      <p>
        <strong>Exemple :</strong> Martin, L., & Bernard, S. (2022). L'impact du numérique sur l'enseignement supérieur. <em>Revue française de pédagogie, 215</em>(2), 45-62. https://doi.org/10.4000/rfp.12345
      </p>

      <h3>Format pour un site web</h3>
      <p>
        Nom, Initiales. (Date de publication). <em>Titre de la page</em>. Nom du site. URL
      </p>
      <p>
        <strong>Exemple :</strong> Ministère de l'Enseignement supérieur. (2024, 15 mars). <em>Réforme des études de Master</em>. https://www.enseignementsup.gouv.fr/reforme-master
      </p>

      <h2>3. Les erreurs les plus fréquentes</h2>
      <ul>
        <li><strong>Oublier le DOI</strong> pour les articles en ligne</li>
        <li><strong>Mettre le prénom complet</strong> au lieu des initiales</li>
        <li><strong>Utiliser « et al. »</strong> dès la première citation (seulement à partir de 3 auteurs en APA 7)</li>
        <li><strong>Ne pas mettre le titre en italique</strong> pour les livres et revues</li>
        <li><strong>Citer une source dans le texte</strong> sans l'inclure dans la bibliographie (et vice versa)</li>
        <li><strong>Confondre les normes</strong> APA avec Harvard ou Vancouver</li>
      </ul>

      <h2>4. Différences entre APA, Harvard et Vancouver</h2>
      <p>
        Votre choix de norme dépend de votre établissement et de votre discipline :
      </p>
      <ul>
        <li><strong>APA</strong> : sciences sociales, psychologie, management, éducation — système auteur-date</li>
        <li><strong>Harvard</strong> : similaire à APA mais avec des variantes de présentation — courant en Belgique et Suisse</li>
        <li><strong>Vancouver</strong> : sciences médicales et infirmières — système numérique (numéros entre crochets)</li>
      </ul>

      <h2>5. Outils pour gérer vos références</h2>
      <p>
        Pour éviter les erreurs et gagner du temps, utilisez un <strong>gestionnaire de références bibliographiques</strong> :
      </p>
      <ul>
        <li><strong>Zotero</strong> (gratuit) : le plus populaire en milieu universitaire francophone</li>
        <li><strong>Mendeley</strong> (gratuit) : intégration avec Word et PDF reader</li>
        <li><strong>EndNote</strong> (payant) : le plus complet pour les thèses de doctorat</li>
      </ul>

      <p>
        La maîtrise des normes APA est un atout majeur pour la qualité de votre mémoire. Si vous avez besoin d'une <strong>vérification de vos citations et de votre bibliographie</strong>, nos experts peuvent relire et corriger l'ensemble de vos références selon les normes exigées par votre université.
      </p>
    </BlogArticleTemplate>
  );
}
