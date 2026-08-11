# Refonte — expert-immo.ch

Site statique (HTML/CSS/JS, aucune dépendance de build) pour
**Analyses & Développements Immobiliers Sàrl**, Carouge.

Remplace l'ancien site Joomla. **Thème clair**, retenu par le bureau.

Pour prendre le projet en main, commence par [ONBOARDING.md](ONBOARDING.md) :
il explique comment modifier et publier le site sans connaître le code.

## Lancer

```bash
python3 -m http.server 8899
# http://localhost:8899
```

Hébergement : n'importe quel serveur statique (Infomaniak, Vercel, Netlify,
Cloudflare Pages, GitHub Pages). Le `.htaccess` est prêt pour Apache/Infomaniak,
le `vercel.json` pour Vercel — les deux portent le même jeu de redirections.

## La palette

Tout se règle dans le bloc `:root` en haut de `assets/css/main.css` :

- fond blanc cassé chaud `#f5f4f0`, texte `#101113`
- accent `#a86c0c` — l'orange du logo, assombri pour rester lisible en petit
  texte sur fond clair (l'original `#e0a33e` ne passait pas le contraste AA)
- trois tokens sémantiques (`--on-invert`, `--tint`, `--scrim`) centralisent les
  valeurs qui dépendent du thème

Une variante sombre avait été présentée lors de la conception ; elle n'est plus
maintenue.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : hero slider, chiffres, types de clients, services, réalisations, territoire, associés, outils, publications, affiliations |
| `identite.html` | Étendue des prestations, conférences, équipe (8 fiches), hommage à Fabrice Strobino |
| `services.html` | Expertises (immobilières / techniques / pathologiques / juridiques), valorisation, AMO-pilotage, architecture |
| `realisations.html` | 14 projets, filtres, galeries en lightbox |
| `outils.html` | Prix terrains 2025, indicateurs semestriels 2025/1, historique depuis 2001, méthodologie |
| `publications.html` | 10 articles de presse + conférences |
| `contact.html` | Coordonnées, plan d'accès, formulaire, contacts directs de l'équipe |
| `mentions-legales.html` | Mentions légales reprises intégralement |

## D'où viennent les sections

Chaque motif a été ré-implémenté (HTML + CSS + animations), pas copié depuis le code source
des sites modèles.

**consilium-bsf.fr**
- « Nos différents types de clients » → rangées icône + libellé, filet vertical accent au survol (`.client-row`)
- « L'excellence au service de vos objectifs » → bloc titre + chiffres animés + visuel vertical (`.stats__grid`, `.stats__media`)
- « Notre écosystème » → colonnes obliques qui s'ouvrent au survol (`.eco`) — réemployé pour les réalisations

**capstan.fr**
- Hero plein écran « cliquez et maintenez » : maintien du clic pour faire progresser un anneau puis changer de vue, compteur `01/04`, barre de progression, curseur personnalisé (`.hero`, `.cursor`)

**animadr.com**
- Section territoire : globe filaire en rotation + bandeaux typographiques sérif défilants (`.territoire`, `.tmq`)
- « Associés » → cartes portrait avec chevron (`.person`)
- « Contenus & actualités » → cartes avec chip de catégorie et pied de carte (`.card`)

Ajouts propres au projet : menu plein écran, accordéons services/méthodologie, lightbox de galerie,
filtres de réalisations, tableau d'indicateurs, formulaire de contact.

## Contenu

Tout le texte provient du site actuel (expert-immo.ch) : prestations, chiffres, coordonnées,
bios, statuts des projets, mentions légales, méthodologie, indicateurs. Rien n'a été inventé.

Deux points sont volontairement différents de l'original :
- les dates de naissance des collaborateurs ne sont pas reprises ;
- les articles de la page Publications pointent vers les pages actuellement en ligne, faute
  d'avoir migré le corps des articles.

## Assets

Repris du site actuel (`assets/img/`) :
- 8 portraits (version portrait 300×400 de la page CV)
- 55 photos de projets (galeries 940×600)
- 5 logos d'associations professionnelles
- 2 visuels d'articles
- PDF grille des prix 2025, chiffrier DCF (PDF + Excel)

Le logo est reconstruit en SVG inline (marque circulaire bleu/orange + wordmark en
couleur de texte, donc adapté au thème) ; le PNG d'origine est conservé dans
`assets/img/logo.png`.

## Technique

- Aucune dépendance : 1 CSS (`assets/css/main.css`), 1 JS (`assets/js/main.js`)
- Polices Google : Archivo (titres), Inter (texte), Instrument Serif (accents)
- Animations d'entrée via IntersectionObserver, avec filet de sécurité au scroll/resize
- Les états masqués sont conditionnés à la classe `.js` : sans JavaScript, tout le contenu reste visible
- `prefers-reduced-motion` respecté
- Plan d'accès : iframe OpenStreetMap (sans cookie tiers)
- Formulaire de contact : `mailto:` vers info@expert-immo.ch — à remplacer par un endpoint serveur
  (Formspree, fonction Infomaniak, etc.) lors de la mise en production

## Reste à faire avant mise en ligne

- Brancher le formulaire sur un vrai backend et ajouter une protection anti-spam
- Migrer le corps des 10 articles de publications
- Ajouter la grille de prix par commune (tableau complet) et l'outil dynamique 2001→2025
- Photos haute définition si disponibles (les visuels actuels plafonnent à 940×600)
- Vérifier avec le client les intitulés de fonction (Chloé Flainville est indiquée
  « Architecte » sur sa fiche et « Architecte d'intérieur » sur la page CV du site actuel)
