# Excellence Catalane — Cours particuliers Perpignan

Site web React + Vite + TypeScript pour Excellence Catalane (tuteur particulier à Perpignan).

## 🚀 Import dans un nouveau projet Replit (étape par étape)

### 1. Créer le nouveau projet Replit
1. Aller sur https://replit.com/~
2. Cliquer **"Create"** (en haut à droite)
3. Choisir **"Import from ZIP"** (ou **"Blank Repl"** puis upload manuel)
4. Nom du projet : `Excellence Catalane Perpignan`
5. Glisser le fichier `excellence-catalane.zip` dans la fenêtre

### 2. Première installation
Replit va automatiquement détecter le fichier `.replit` et démarrer.
Si rien ne se passe, ouvrir le Shell et taper :
```bash
npm install
npm run dev
```

### 3. Vérifier la prévisualisation
Le site doit s'afficher dans le panneau preview sur le port 5000.

### 4. Publier
Cliquer sur **"Publish"** en haut à droite → choisir **"Static Site"** → cliquer **"Publish"**.

URL automatique : `excellence-catalane-perpignan-xxx.replit.app`

### 5. Brancher un domaine perso (optionnel)
Dans le nouveau projet → onglet **"Domains"** → **"Connect your own domain"** → suivre les instructions DNS de Hostinger / OVH / Gandi.

## 📁 Structure

```
excellence-catalane/
├── src/              Code source React
├── public/           Assets statiques (favicon, sitemap, robots, images)
├── index.html        Template HTML principal
├── package.json      Dépendances (autonome, hors monorepo)
├── vite.config.ts    Config Vite (base = "/")
├── tsconfig.json     Config TypeScript
└── .replit           Config Replit (workflow + deployment static)
```

## 🛠 Commandes

| Commande | Action |
|---|---|
| `npm install` | Installer les dépendances |
| `npm run dev` | Lancer le serveur de dev (port 5000) |
| `npm run build` | Build production dans `dist/` |
| `npm run preview` | Prévisualiser le build production |

## 📞 Contact (à mettre à jour si besoin)
- WhatsApp : +33 6 61 95 64 95
- Site : https://excellence-catalane.fr (à brancher)
