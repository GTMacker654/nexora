# Nexora — boîte à outils numérique

Première version statique de Nexora, conçue pour être publiée gratuitement sur GitHub Pages.

## Inclus dans cette version

- 30 outils utilisables directement dans le navigateur : QR code, PDF, images, texte, calcul, générateurs et outils développeurs.
- Recherche, catégories et favoris.
- Historique récent conservé sur l'appareil.
- Thème clair/sombre et sélection de 9 langues pour l'interface principale.
- Pages Communauté, Profil, Administration, Aide et Confidentialité.
- Structure PWA (manifest + service worker) pour permettre l'installation sur les appareils compatibles.
- Intégration Supabase préparée pour les comptes email/mot de passe, Google OAuth, profils, propositions et publications modérées.

## Limites à connaître

Cette version est un frontend statique. Sans configuration Supabase, les comptes, la synchronisation, l'espace administrateur et la communauté restent inactifs. Les favoris et l'historique sont stockés uniquement dans le navigateur courant.

Le partage réel de fichiers en ligne, les paiements premium et l'assistant IA ne sont pas activés dans cette première livraison. Il faut un stockage et des règles serveur pour le partage, un prestataire de paiement pour les abonnements, et un backend/proxy sécurisé pour les appels IA. Ne mets jamais une clé secrète d'API dans le JavaScript public. Les clés personnelles d'IA ne doivent pas être envoyées dans les profils.

Le générateur QR et les outils PDF chargent leurs bibliothèques depuis des CDN publics. Une connexion Internet est donc nécessaire pour ces fonctions ; les autres outils sans dépendance sont utilisables localement.

## Prévisualiser sur ton PC

Ouvre le dossier dans VS Code, puis démarre un serveur local (recommandé pour tester le service worker) :

```bash
python -m http.server 8000
```

Ouvre ensuite http://localhost:8000.

Tu peux aussi ouvrir `index.html` directement, mais la PWA et certains modules ES peuvent ne pas fonctionner correctement en `file://`.

## Publier gratuitement sur GitHub Pages

1. Crée un dépôt GitHub public nommé par exemple `nexora`.
2. Envoie tout le contenu de ce dossier à la racine du dépôt.
3. Dans GitHub : Settings → Pages.
4. Choisis `Deploy from a branch`, branche `main`, dossier `/ (root)`, puis Save.
5. GitHub affichera l'adresse publique du site.

Le dépôt public signifie que le code source est visible. N'y ajoute aucun secret.

## Activer Supabase

1. Crée un projet sur https://supabase.com.
2. Dans Project Settings → API, copie l'URL du projet et la clé `anon`/`publishable`.
3. Ouvre `assets/js/config.js` et renseigne les deux valeurs :

```js
export const SUPABASE_URL = 'https://TON-PROJET.supabase.co';
export const SUPABASE_ANON_KEY = 'TA_CLE_ANON_OU_PUBLISHABLE';
```

La clé anon/publishable est prévue pour le navigateur. N'utilise jamais la clé `service_role` dans ce fichier.

4. Dans Supabase → SQL Editor, exécute `supabase/schema.sql`.
5. Dans Authentication → URL Configuration, ajoute l'adresse GitHub Pages dans les URL autorisées et configure l'URL de redirection.
6. Pour Google, active le fournisseur Google dans Authentication → Providers et renseigne les identifiants OAuth créés dans Google Cloud Console.
7. Crée ton compte Nexora, récupère son UUID dans Authentication → Users, puis exécute dans le SQL Editor :

```sql
update public.profiles set role = 'admin' where id = 'TON_UUID';
```

Le rôle doit être attribué manuellement depuis le tableau de bord Supabase. L'interface du site ne permet pas à un membre de devenir administrateur lui-même.

## Avant une ouverture publique

- Compléter et vérifier les traductions de tous les textes et descriptions d'outils.
- Compléter la politique de confidentialité et les mentions légales applicables, prévoir le consentement aux traceurs si nécessaire.
- Tester les règles RLS avec un compte standard et un compte administrateur.
- Définir les règles de modération et de signalement.
- Configurer le stockage des fichiers, les quotas, limites de taille, types MIME autorisés, expiration automatique et protection anti-abus avant d'activer le partage.
- Tester sur mobile, tablette et plusieurs navigateurs.
- Vérifier les quotas gratuits des services externes utilisés.

## Structure

```text
nexora-site/
├── index.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       └── config.js
└── supabase/schema.sql
```
