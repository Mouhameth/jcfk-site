# Site vitrine J.C.F.K

Site bilingue (français / anglais) de la crèche et école maternelle J.C.F.K, aux Almadies (Dakar).
Next.js (App Router) + TypeScript, formulaire de contact envoyé par e-mail avec Resend.

## Démarrer

```bash
pnpm install
cp .env.example .env.local   # puis remplir les valeurs
pnpm dev                      # http://localhost:3000
```

Production : `pnpm build` puis `pnpm start`. Node.js 20.9 ou plus récent.

## Variables d'environnement

| Variable | Rôle |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Adresse publique du site, sans barre finale. Sert au référencement (canonical, sitemap, Open Graph). |
| `RESEND_API_KEY` | Clé API Resend. Reste côté serveur. |
| `CONTACT_TO_EMAIL` | Adresse(s) qui reçoivent les messages (séparées par des virgules). |
| `CONTACT_FROM_EMAIL` | Expéditeur, sur un domaine vérifié dans Resend. |

### Mettre en place Resend

1. Créer un compte sur resend.com, puis une clé API.
2. Ajouter et vérifier le domaine de l'école (enregistrements DNS indiqués par Resend).
3. Renseigner les quatre variables ci-dessus chez l'hébergeur.

Pour un premier essai sans domaine, `CONTACT_FROM_EMAIL="JCFK <onboarding@resend.dev>"` fonctionne,
mais n'envoie qu'à l'adresse du compte Resend.

## À compléter avant la mise en ligne

- `src/lib/site.ts` : horaires d'ouverture (`hours`) et numéro WhatsApp (`whatsapp`, supposé identique au téléphone).
- `src/i18n/dictionaries/fr.ts` et `en.ts` : tous les textes du site. Le déroulé « Une journée à J.C.F.K » est un exemple à adapter.
- Programmes annuels (`annual` dans les dictionnaires) : les tranches d'âge (3–5, 5–6, 3–6 ans) sont des valeurs usuelles,
  à faire confirmer par l'école ; les frais d'inscription sont affichés « à partir de 50 000 FCFA ».
- `src/assets/` : la galerie contient cinq images d'illustration (générées, pas des photos de l'école) ; les remplacer par de vraies photos de l'école
  (mêmes noms de fichiers, ou adapter `galleryImages` dans `src/app/[lang]/page.tsx`).
- Logo : `src/assets/logo.png` est extrait d'une affiche. Le remplacer par le fichier original pour un rendu net,
  ainsi que `src/app/icon.png`, `src/app/apple-icon.png`, `public/icon-*.png` et `public/og.jpg`.

## Organisation

```
src/app/[lang]/        pages /fr et /en (layout, page, page introuvable)
src/app/actions/       envoi du formulaire (action serveur + Resend)
src/app/sitemap.ts     sitemap.xml ; robots.ts ; manifest.ts
src/components/        en-tête, pied de page, formulaire, icônes
src/i18n/              langues et textes
src/lib/               coordonnées de l'école, validation, limite d'envois
src/proxy.ts           redirige « / » vers /fr ou /en selon la langue du navigateur
next.config.ts         en-têtes de sécurité
```

## Rapidité

- Pages /fr et /en générées à l'avance (statiques).
- Images servies en AVIF/WebP aux bonnes tailles ; photo d'accueil préchargée.
- Polices hébergées par le site (aucun appel à Google Fonts), aucun script tiers.
- Seul le formulaire embarque du JavaScript côté navigateur.

## Sécurité

- En-têtes : Content-Security-Policy, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy.
- Formulaire : validation côté serveur (zod), champ piège anti-robots, limite de 5 envois par 10 minutes et par adresse IP
  (plus un plafond global de 30 envois par 10 minutes), contenu échappé dans le mail, clé Resend jamais envoyée au navigateur.
- Limites connues : la limite d'envois est gardée en mémoire (sur un hébergement à plusieurs instances, elle freine sans
  garantir) ; la CSP autorise les scripts « inline », nécessaires aux pages statiques de Next.js. Pour aller plus loin :
  un CAPTCHA (par exemple Cloudflare Turnstile) et une limite partagée (par exemple Upstash).

## Référencement

- Titre, description, URL canonique et balises hreflang par langue ; Open Graph et image de partage.
- `sitemap.xml`, `robots.txt`, données structurées schema.org (école + questions fréquentes).
- Après la mise en ligne : déclarer le site dans Google Search Console et y soumettre `/sitemap.xml` ;
  créer la fiche Google Business Profile de l'école.

## Déploiement

Le plus simple : Vercel (import du dépôt, ajout des variables d'environnement, branchement du nom de domaine).
Tout hébergeur Node.js convient aussi (`pnpm build`, `pnpm start`).
