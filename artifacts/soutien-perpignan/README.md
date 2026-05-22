# Excellence Catalane — Site web

Site marketing SEO-optimisé pour Excellence Catalane, cours particuliers à Perpignan
(mathématiques, comptabilité, contrôle de gestion, finance).

**Stack** : React + Vite + TypeScript + Tailwind v4 + wouter. Aucun backend.

---

## 1. Lancer le site en local

Depuis la racine du monorepo :

```bash
# démarre le serveur de développement (port défini par PORT, lu auto)
# Replit : utilise le workflow "artifacts/soutien-perpignan: web"
```

Le site est servi sur le sous-chemin `/soutien-perpignan/` dans le preview Replit.
En production sur domaine propre, il sera servi à la racine `/`.

---

## 2. Ajouter un article de blog

1. Ouvrir `src/content/posts.tsx`.
2. Copier l'un des objets `Post` existants et le coller en tête du tableau `POSTS`.
3. Remplir au minimum :
   - `slug` : URL kebab-case unique, ex. `bts-cg-revision-finale-2027`
   - `title` : titre H1 et balise `<title>`
   - `description` : 140-160 caractères pour la meta description et l'OG
   - `date` : ISO `YYYY-MM-DD`
   - `category` : une des catégories existantes (Mathématiques, Comptabilité, Méthodologie, Reconversion, Finance, Prépa)
   - `readingMinutes` : estimation honnête
   - `cover` : chemin vers une image dans `public/images/` (ex. `/images/portrait.jpg`)
   - `intro` : chapô qui apparaît sous le titre
   - `body` : corps de l'article en JSX (utiliser les composants H2/H3/P/UL/LI/Q déjà importés)
   - `faq` : 3-5 questions/réponses pour le JSON-LD FAQPage et l'accordéon en bas d'article
4. **Important** : ajouter une ligne `<url>` correspondante dans `public/sitemap.xml` pour
   que Google indexe l'article. Format :

   ```xml
   <url>
     <loc>https://excellence-catalane.fr/blog/le-slug-de-larticle</loc>
     <changefreq>monthly</changefreq>
     <priority>0.7</priority>
     <lastmod>YYYY-MM-DD</lastmod>
   </url>
   ```

5. Sauvegarder, le serveur dev recharge automatiquement.

---

## 3. Modifier les textes, tarifs, coordonnées

- **Téléphone, email, tarifs, communes, horaires** : `src/lib/constants.ts`
  (tout est centralisé — modifier ici se propage partout).
- **JSON-LD LocalBusiness statique** : `index.html` (à mettre à jour si le téléphone ou
  l'adresse change — c'est le seul endroit où il faut faire le changement en double avec
  les constants).
- **Contenu des pages matières** : `src/content/matieres.ts`.
- **Pages institutionnelles** : `src/pages/Mentions.tsx` et `src/pages/Confidentialite.tsx`
  (penser à compléter le SIRET et le nom du directeur de publication).

---

## 4. Changer l'URL canonique (acheter et brancher un domaine)

Aujourd'hui les pages sont configurées avec `https://excellence-catalane.fr` comme
domaine canonique. Pour utiliser un autre domaine :

1. Modifier la constante `SITE_URL` dans `src/lib/constants.ts`.
2. Modifier toutes les occurrences de `https://excellence-catalane.fr` dans
   `index.html` et `public/sitemap.xml` et `public/robots.txt`.

### Acheter un domaine

Quelques registrars conseillés (français, support correct) :
- **OVH** (ovh.com) — autour de 7 €/an pour `.fr`
- **Gandi** (gandi.net) — autour de 15 €/an, interface très propre
- **Infomaniak** (infomaniak.com) — suisse, fiable, ~12 €/an

Domaines pertinents à viser (vérifier dispo) :
- `excellence-catalane.fr` (préféré)
- `soutien-perpignan.fr`
- `prof-particulier-perpignan.fr`
- `cours-perpignan.fr`

### Brancher le domaine sur Replit Deploy

Une fois le site déployé sur Replit (voir section 6) :
1. Aller dans **Deploy → Custom domain** sur Replit.
2. Suivre les instructions DNS (CNAME ou A record).
3. Attendre la propagation DNS (~30 min à 4 h).
4. Le certificat SSL est généré automatiquement par Replit.

---

## 5. Créer la fiche Google Business Profile (GBP)

C'est ce qui fait apparaître le site dans les résultats locaux Google et dans Google Maps.
**À faire dès le lancement.**

1. Aller sur [business.google.com](https://business.google.com) et créer un profil.
2. Choisir la catégorie principale : **Cours particuliers** (ou "Tutorat").
3. Renseigner exactement les informations suivantes (cohérence avec le site = critère SEO) :
   - **Nom** : `Excellence Catalane`
   - **Adresse** : adresse exacte à Perpignan (peut être masquée publiquement si livraison à domicile)
   - **Téléphone** : `06 61 95 64 95`
   - **Site web** : `https://excellence-catalane.fr` (une fois le domaine en place)
   - **Horaires** : Lundi-Samedi 8h-21h, Dimanche sur rendez-vous
4. **Description optimisée (texte prêt à coller, ~750 caractères max)** :

> Excellence Catalane propose des cours particuliers à Perpignan et dans les Pyrénées-Orientales : mathématiques (collège, lycée toutes spécialités, prépa HEC), comptabilité, contrôle de gestion et finance d'entreprise (BTS CG, DCG, BUT GEA, ESC, adultes en reconversion). Prof formé en prépa HEC scientifique (Emmanuel d'Alzon, Nîmes) puis major d'ESC en finance et contrôle de gestion, avec plus de 10 ans d'expérience auprès de centaines d'élèves. Cours à domicile dans toute l'agglomération de Perpignan (Cabestany, Saint-Estève, Canet-en-Roussillon, Rivesaltes, Pia, Toulouges) ou en visio. Tarif unique 30 €/h, sans engagement. Première séance d'évaluation offerte. Téléphone : 06 61 95 64 95.

5. **Photos à uploader** (importantes pour la conversion) :
   - Le portrait principal du prof (déjà dans `public/images/portrait.jpg`)
   - 1-2 photos d'ambiance (lieu de travail, livres, équations sur tableau)
   - Le logo si disponible
6. **Demander des avis dès les premières semaines** : 5 à 10 avis Google des premiers
   élèves ou parents font une énorme différence dans le ranking local. Envoyer un lien
   direct `https://g.page/r/...` aux clients satisfaits.

---

## 6. Déploiement et SEO post-lancement

### Publier le site

1. Sur Replit, ouvrir l'onglet **Deploy**.
2. Choisir "Static" ou "Reserved VM" selon le besoin (Static suffit ici, c'est moins cher).
3. Configurer le domaine personnalisé (voir section 4).

### Étapes SEO post-lancement (par ordre de priorité)

1. **Google Search Console** : ajouter la propriété, soumettre `sitemap.xml`
   (search.google.com/search-console).
2. **Google Business Profile** : créer la fiche (voir section 5).
3. **Avis Google** : demander 5-10 avis aux premiers élèves dans les 4 premières semaines.
4. **Backlinks locaux** :
   - Inscription gratuite sur PagesJaunes
   - Inscription sur l'annuaire de la mairie de Perpignan / CCI Pyrénées-Orientales
   - Partenariats avec BGE Perpignan, Lexom, etc. (déjà mentionnés sur le site)
5. **Bing Webmaster Tools** : soumission équivalente à Google Search Console.
6. **Suivi mensuel** : vérifier le positionnement sur les mots-clés principaux
   (`prof particulier maths Perpignan`, `cours comptabilité Perpignan`, `BTS CG Perpignan`).

### Performance et accessibilité

Avant publication, lancer un audit Lighthouse (DevTools → Lighthouse) sur la page d'accueil
et viser :
- Performance ≥ 90
- Accessibility ≥ 95
- Best Practices ≥ 95
- SEO = 100

---

## 7. Conventions de développement

- Tous les liens internes utilisent `<Link href="..." />` de `wouter` — le préfixe
  d'URL est géré automatiquement par le `<WouterRouter base>` dans `src/App.tsx`,
  **ne pas modifier**.
- Les images dans `public/` se référencent via `${import.meta.env.BASE_URL}images/foo.jpg`
  pour fonctionner correctement sous le préfixe de route.
- Le hook `useSeo` centralise la gestion des balises `<title>`, meta, OG et JSON-LD
  par page. À utiliser systématiquement sur chaque nouvelle page.
- Pas d'emoji dans l'UI.
- Numéro de téléphone unique : modifier dans `src/lib/constants.ts` et dans `index.html` (JSON-LD statique).
