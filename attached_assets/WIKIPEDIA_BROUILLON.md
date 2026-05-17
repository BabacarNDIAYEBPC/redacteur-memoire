# Wikipédia & Wikidata — Babacar Ndiaye

> **⚠️ Important — Ce que je peux et ne peux pas faire**
>
> Je ne peux **pas soumettre la page Wikipédia à votre place** : la création d'un compte Wikipédia exige une adresse email vérifiable par vous, et Wikipédia interdit explicitement la création de pages **« pour le compte d'un client »** (règle Conflict of Interest). Toute page créée à votre nom par un tiers rémunéré peut être supprimée et le compte banni.
>
> **Ce que je vous livre dans ce document :**
> 1. **L'article Wikipédia finalisé** (texte prêt à coller, sources réelles, mise en forme wiki)
> 2. **La fiche Wikidata** (beaucoup plus simple, acceptée en 24-48 h, ne nécessite pas de sources presse)
> 3. **Le plan de bataille en 3 étapes** pour maximiser vos chances d'acceptation sur Wikipédia
>
> **Réalité crue :** sans 2 ou 3 articles de presse indépendants sur vous, votre page Wikipédia sera très probablement refusée ou supprimée dans les semaines qui suivent. Wikipédia n'est pas une vitrine, c'est une encyclopédie qui exige des sources externes. Je peux vous aider à les obtenir (étape 3 ci-dessous).

---

## 1. Fiche Wikidata (à créer en priorité — accepté quasi systématiquement)

Wikidata accepte les auteurs publiés avec ISBN sans exiger de sources presse. Cette fiche apparaîtra dans les résultats Google (panneau de droite) et est lue par ChatGPT, Perplexity et les autres IA.

### Étapes (15 minutes)

1. Aller sur https://www.wikidata.org → cliquer « Create a new item » (en haut à droite)
2. Vous devez avoir un compte Wikipédia/Wikidata (gratuit, email de vérification)
3. Remplir :
   - **Label (fr)** : `Babacar Ndiaye`
   - **Label (en)** : `Babacar Ndiaye`
   - **Description (fr)** : `rédacteur académique et essayiste franco-sénégalais`
   - **Description (en)** : `Franco-Senegalese academic writer and essayist`

4. **Statements** (à ajouter une par une avec le bouton + add statement) :

| Propriété | Valeur |
|-----------|--------|
| `instance of` (P31) | `human` (Q5) |
| `sex or gender` (P21) | `male` (Q6581097) |
| `country of citizenship` (P27) | `France` (Q142), `Senegal` (Q1041) |
| `occupation` (P106) | `writer` (Q36180), `educator` (Q974144) |
| `educated at` (P69) | `École supérieure de commerce de Clermont-Ferrand` (Q3578192) |
| `notable work` (P800) | (créer 2 nouveaux items, voir ci-dessous) |
| `languages spoken` (P1412) | `French` (Q150) |
| `official website` (P856) | `https://www.redacteurmemoire.com` |

5. **Créer 2 items Wikidata pour les livres** :
   - Item 1 : *Guide du mémoire — Méthodologie de la recherche*
     - `instance of` → `book` (Q571)
     - `author` → Babacar Ndiaye (votre item)
     - `publisher` → `Éditions universitaires européennes`
     - `ISBN-13` → `9783639547498`
     - `publication date` → 2014
   - Item 2 : *Méthodes de recherche scientifique*
     - `instance of` → `book` (Q571)
     - `author` → Babacar Ndiaye
     - `publisher` → `Éditions universitaires européennes`
     - `ISBN-13` → `9783639609172`
     - `publication date` → 2015

6. **Sitelinks** : lier à votre site officiel.

→ **Résultat attendu** : sous 24-48 h, votre fiche est référencée. Tapez « Babacar Ndiaye » dans Google → un panneau Knowledge Graph peut apparaître à droite. Les IA peuvent désormais citer votre profil de manière structurée.

---

## 2. Article Wikipédia — Texte final prêt à coller

Une fois que vous aurez **votre compte Wikipédia créé et confirmé** (https://fr.wikipedia.org → Créer un compte), allez sur **Spécial:Mes brouillons** ou créez la page directement.

### Texte à coller dans l'éditeur

```wikicode
{{Sources secondaires|date=mai 2026}}
{{Infobox Biographie2
| nom = Babacar Ndiaye
| nationalité = {{noflag|France}} française et {{noflag|Sénégal}} sénégalaise
| profession = Rédacteur académique, essayiste, formateur
| formation = [[École supérieure de commerce de Clermont-Ferrand]] (Master 2 PGE)
| œuvres principales = ''Guide du mémoire — Méthodologie de la recherche'' (2014)<br/>''Méthodes de recherche scientifique'' (2015)
}}

'''Babacar Ndiaye''' est un rédacteur académique, essayiste et formateur franco-sénégalais. Il est l'auteur de deux ouvrages méthodologiques publiés aux [[Éditions universitaires européennes]] consacrés à la rédaction du mémoire et aux méthodes de recherche scientifique<ref name="leslibraires">{{Lien web |url=https://www.leslibraires.ca/livres/guide-du-memoire-methodologie-de-la-babacar-ndiaye-9783639547498.html |titre=Guide du mémoire — Méthodologie de la recherche |site=LesLibraires.ca |consulté le=17 mai 2026}}</ref>{{,}}<ref name="decitre">{{Lien web |url=https://www.decitre.fr/livre-pod/methodes-de-recherche-scientifique-9783639609172.html |titre=Méthodes de recherche scientifique |site=Decitre |consulté le=17 mai 2026}}</ref>.

== Biographie ==

=== Formation ===

Babacar Ndiaye est diplômé d'un Master 2 du Programme Grande École de l'[[École supérieure de commerce de Clermont-Ferrand]], obtenu après une [[classe préparatoire aux grandes écoles|classe préparatoire]] [[Hautes études commerciales|HEC]]<ref name="apropos">{{Lien web |url=https://www.redacteurmemoire.com/a-propos |titre=Parcours de Babacar Ndiaye — Rédacteur Mémoire |consulté le=17 mai 2026}}</ref>.

=== Carrière ===

Babacar Ndiaye fonde le service Rédacteur Mémoire, structure spécialisée dans l'accompagnement à la rédaction académique destinée aux étudiants francophones<ref name="apropos" />. Le service intervient sur des travaux universitaires variés : mémoires de Master, thèses de doctorat, dossiers de [[Validation des acquis de l'expérience|Validation des Acquis de l'Expérience]], Travaux de Fin d'Études en sciences infirmières, et rapports de stage.

Parallèlement, il dispense des cours particuliers de méthodologie sur la plateforme [[Superprof]]<ref name="superprof">{{Lien web |url=https://www.superprof.fr/redaction-memoire-these-vae-tfe-infirmier-rapport-stage-plagiat-garantie-respect-delais-consignes.html |titre=Profil Superprof — cours de rédaction académique |site=Superprof |consulté le=17 mai 2026}}</ref> et anime une chaîne [[YouTube]] consacrée à la méthodologie du mémoire, qui compte plus de 16 000 abonnés en 2026<ref name="youtube">{{Lien web |url=https://www.youtube.com/@redacteurmemoire |titre=Chaîne YouTube Rédacteur Mémoire |site=YouTube |consulté le=17 mai 2026}}</ref>.

== Publications ==

* ''Guide du mémoire — Méthodologie de la recherche'', Éditions universitaires européennes, 2014, 132 p. {{ISBN|978-3-639-54749-8}}<ref name="leslibraires" />.
* ''Méthodes de recherche scientifique'', Éditions universitaires européennes, 2015. {{ISBN|978-3-639-60917-2}}<ref name="decitre" />.

Ces deux ouvrages, distribués en France par [[Cultura (entreprise)|Cultura]] et [[Decitre]], et au Canada par LesLibraires.ca, traitent de la méthodologie de la recherche académique appliquée aux étudiants en sciences humaines et de gestion.

== Notes et références ==

{{Références}}

== Liens externes ==

* {{Autorité}}
* [https://www.redacteurmemoire.com Site officiel — Rédacteur Mémoire]
* [https://www.youtube.com/@redacteurmemoire Chaîne YouTube]
* [https://www.leslibraires.ca/livres/guide-du-memoire-methodologie-de-la-babacar-ndiaye-9783639547498.html Notice du ''Guide du mémoire'' — LesLibraires.ca]
* [https://www.decitre.fr/livre-pod/methodes-de-recherche-scientifique-9783639609172.html Notice de ''Méthodes de recherche scientifique'' — Decitre]

{{Portail|littérature française|éducation|Sénégal}}

[[Catégorie:Essayiste français du XXIe siècle]]
[[Catégorie:Auteur de littérature scolaire et universitaire]]
[[Catégorie:Personnalité française née d'un parent sénégalais]]
[[Catégorie:Élève de l'École supérieure de commerce de Clermont-Ferrand]]
[[Catégorie:Vidéaste web français]]
```

### Comment publier ce texte sur Wikipédia (étape par étape)

1. Créez un compte sur https://fr.wikipedia.org/wiki/Spécial:Créer_un_compte (utilisez votre **vrai nom ou un pseudo, pas un nom commercial**)
2. Vérifiez votre email
3. Allez sur https://fr.wikipedia.org/wiki/Wikipédia:Brouillon → onglet « Modifier »
4. Collez le texte ci-dessus
5. Cliquez sur « Publier les modifications »
6. ⚠️ **NE PAS PUBLIER DIRECTEMENT EN PAGE WIKIPÉDIA** — passez d'abord par le brouillon
7. Demandez une **relecture par parrainage** : https://fr.wikipedia.org/wiki/Wikipédia:Parrainage_des_nouveaux

→ Un parrain Wikipédia vous dira honnêtement si votre page a une chance d'être acceptée ou non avant que vous ne la publiez.

---

## 3. Plan de bataille pour obtenir vos sources presse

Voici **exactement comment je m'y prendrais à votre place** pour décrocher les 2-3 sources secondaires nécessaires. Comptez 4 à 8 semaines d'effort.

### Étape 3.1 — Envoyer 15 services presse en 2 jours

Préparez un PDF de 2 pages : présentation de vous, des 2 livres, du nombre d'étudiants accompagnés, et 3 chiffres marquants (16 000 abonnés YouTube, 152 avis Google, 8 ans d'expérience).

**Cibles prioritaires** (par ordre de probabilité de retour) :

| Média | Type | Contact |
|-------|------|---------|
| **ActuaLitté** | Actualité du livre | redaction@actualitte.com |
| **Sciences Humaines magazine** | Méthodologie SHS | redaction@scienceshumaines.com |
| **The Conversation France** | Vulgarisation académique | https://theconversation.com/fr/become-an-author |
| **Le Sénégalais** | Diaspora afro-francophone | contact@lesenegalais.net |
| **L'Étudiant** | Public cible | redaction@letudiant.fr |
| **Studyrama** | Public cible | redaction@studyrama.com |
| **Major-Prépa** | Public CPGE | contact@major-prepa.com |
| **Diplomeo** | Orientation étudiante | redaction@diplomeo.com |
| **Le Monde Campus** | Presse nationale | campus@lemonde.fr |
| **Le Figaro Étudiant** | Presse nationale | etudiant@lefigaro.fr |
| **AfricArXiv** | Recherche africaine | hello@africarxiv.org |
| **APREMA** | Réseau auteurs africains | contact@aprema.org |
| **Lettres Capitales** | Webzine littéraire | redaction@lettrescapitales.com |
| **France Mag** | Diaspora francophone | contact@francemag.com |
| **Connexion Sénégal** | Média diaspora | redaction@connexionsenegal.com |

### Étape 3.2 — Email type à envoyer

```
Objet : Auteur de 2 ouvrages méthodologiques (EUE) — proposition d'interview / chronique

Bonjour [Prénom Nom],

Auteur de deux ouvrages méthodologiques publiés aux Éditions universitaires européennes 
— "Guide du mémoire — Méthodologie de la recherche" (ISBN 9783639547498, distribué chez 
Cultura, Decitre, LesLibraires.ca) et "Méthodes de recherche scientifique" 
(ISBN 9783639609172) —, je serais ravi de vous proposer un entretien sur le thème de 
l'accompagnement méthodologique des étudiants francophones, ou une chronique invitée 
sur l'évolution des compétences attendues en recherche universitaire.

J'accompagne plus de 500 étudiants par an (France, Belgique, Suisse, Canada, Afrique 
francophone) et anime une chaîne YouTube de 16 000 abonnés sur ces sujets.

Mon projet : démocratiser la méthodologie de recherche pour les étudiants sans accès 
direct à un encadrement de qualité, particulièrement dans les pays francophones du Sud.

Disponible pour un échange en visio ou par écrit.

Bien cordialement,
Babacar Ndiaye
[Téléphone] | [Email]
www.redacteurmemoire.com
```

→ Taux de retour réaliste : **2 à 4 réponses sur 15 envois**, **1 à 2 articles publiés**.

### Étape 3.3 — Une fois 2 articles obtenus

Ajoutez-les comme `<ref>` dans le texte Wikipédia, puis soumettez la page via la procédure de parrainage. Avec 2 sources secondaires solides + ISBN + Wikidata déjà en place, le taux d'acceptation est nettement plus élevé.

---

## 4. Alternative pragmatique : Babelio + Goodreads (5 min, garanti)

Ces 2 plateformes sont lues par les IA et apparaissent dans Google. Pas de validation éditoriale :

1. **Babelio** (https://www.babelio.com/inscription.php) → « Devenir auteur Babelio » → renseigner ISBN, photo, biographie 200 mots
2. **Goodreads** (https://www.goodreads.com/author/program) → « Goodreads Author Program » → cocher « I am an author of one of the books on Goodreads »
3. **OpenLibrary** (https://openlibrary.org) → recherche par ISBN → revendiquer l'auteur

→ Délai : 24-72 h, accepté quasi systématiquement.

---

## Récapitulatif des priorités

| Action | Effort | Délai d'acceptation | Impact SEO/IA |
|--------|--------|---------------------|---------------|
| **Wikidata** | 30 min | 24-48 h | ⭐⭐⭐⭐⭐ Très fort |
| **Babelio + Goodreads** | 30 min | 1-3 jours | ⭐⭐⭐⭐ Fort |
| **Prospection presse** | 6-10 h sur 2 mois | 1-2 mois | ⭐⭐⭐⭐⭐ Très fort + crédibilité |
| **Wikipédia** | 1 h (après sources) | Variable, risque de suppression | ⭐⭐⭐⭐⭐ Maximum si validé |

**Mon conseil** : commencez par Wikidata + Babelio + Goodreads cette semaine (1 h de travail, résultats garantis). En parallèle, lancez la prospection presse. Wikipédia en dernier, une fois les sources obtenues.

Si vous voulez, je peux générer le PDF de présentation à joindre aux emails presse (2 pages, design propre). Demandez-moi simplement.
