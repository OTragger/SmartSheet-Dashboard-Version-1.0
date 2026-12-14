# SmartSheet Dashboard

Application de visualisation de tableurs avec :
- Import Excel (.xlsx/.xls) et CSV dans le navigateur.
- Import Google Sheets par URL partageable (export CSV).
- Indicateurs, aperçu, recherche, filtres, tri et export CSV.
- Assistant IA via une route serveur sécurisée `/api/analyze`.
- Version web déployable sur Vercel.
- Version bureau Windows/macOS/Linux avec Electron.

## 1. Prérequis
Installez Node.js 20 ou supérieur : https://nodejs.org/

## 2. Lancer en local (version web)
```bash
npm install
npm run dev
```
Ouvrez l'adresse indiquée par Vite, généralement http://127.0.0.1:5173.

## 3. Générer l'installateur PC
Sous Windows :
```bash
npm install
npm run desktop:win
```
L'installateur sera créé dans `release/`.
Pour macOS : `npm run desktop:mac`
Pour Linux : `npm run desktop:linux`

Note : un installateur Windows doit idéalement être construit sur Windows. Les versions macOS/Linux doivent être construites sur leur système respectif ou via une CI adaptée.

## 4. Déployer gratuitement sur Vercel
1. Créez un compte gratuit sur https://vercel.com/
2. Créez un dépôt GitHub et envoyez-y le contenu de ce dossier.
3. Dans Vercel, choisissez **Add New → Project**, puis importez le dépôt.
4. Framework : Vite (ou Other). Build command : `npm run build`. Output directory : `dist`.
5. Déployez.

Vous pouvez aussi utiliser la CLI :
```bash
npm install -g vercel
vercel
```

## 5. Activer SmartSheet AI
L'assistant IA nécessite une clé API OpenAI et un déploiement serveur compatible avec les fonctions Vercel.

Dans Vercel : Project → Settings → Environment Variables :
- Name : `OPENAI_API_KEY`
- Value : votre clé API OpenAI
- Environments : Production, Preview (selon votre besoin)

Redéployez ensuite le projet. La clé reste côté serveur et ne doit jamais être placée dans le code frontend.

L'utilisation de l'API OpenAI peut engendrer des frais distincts de l'hébergement Vercel. Le plan gratuit Vercel ne rend pas l'API IA gratuite.

## 6. Google Sheets
La feuille doit être accessible par lien ou publiée. Pour les feuilles privées, une intégration OAuth Google est nécessaire et n'est pas incluse dans cette première version.

## 7. Limites et confidentialité
- Les fichiers Excel/CSV sont analysés localement dans le navigateur.
- Pour l'analyse IA, l'application transmet les en-têtes et jusqu'à 300 lignes d'exemple à l'API configurée. La route refuse les fichiers de plus de 5 000 lignes pour éviter une requête excessive.
- Ne transmettez pas de données personnelles, confidentielles ou réglementées sans validation de votre politique de sécurité.
- Cette première version ne sauvegarde pas les données après fermeture/actualisation de la page.
