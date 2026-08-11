# Site expert-immo.ch — guide de reprise

Bienvenue. Ce dépôt contient le nouveau site d'**Analyses & Développements
Immobiliers Sàrl** (Carouge, Genève). Ce guide te donne tout ce qu'il faut pour
le modifier et le publier, même sans connaître le projet.

Si tu lis ceci dans Claude Code, tu peux simplement lui demander ce que tu veux
faire en français — par exemple « mets à jour la grille des prix 2026 » — il
saura où intervenir grâce à ce document.

---

## 1. Ce que c'est

Un site **statique** : uniquement du HTML, du CSS et un fichier JavaScript.
Pas de WordPress, pas de Joomla, pas de base de données, rien à installer.
Ça veut dire deux choses agréables : rien ne peut « tomber en panne » tout seul,
et il n'y a aucune mise à jour de sécurité à faire.

Il remplace l'ancien site Joomla, qui n'était plus maintenu.

**8 pages** : accueil, identité, services, réalisations, outils, publications,
contact, mentions légales — plus une page 404.

---

## 2. Mise en route

```bash
cd ~/expert-immo-refonte
python3 -m http.server 8899
```

Puis ouvre **http://localhost:8899** dans le navigateur. C'est une copie locale :
tout ce que tu modifies s'y voit immédiatement (recharge la page), sans que le
site en ligne ne bouge.

Pour arrêter le serveur : `Ctrl+C` dans le terminal.

---

## 3. Où se trouve quoi

| Ce que tu veux changer | Fichier |
|---|---|
| Page d'accueil | `index.html` |
| Équipe, biographies | `identite.html` |
| Prestations | `services.html` |
| Projets et photos | `realisations.html` |
| Grille des prix, indicateurs | `outils.html` |
| Articles de presse | `publications.html` |
| Coordonnées, formulaire | `contact.html` |
| Couleurs, typographie, mise en page | `assets/css/main.css` |
| Animations, menu, galerie | `assets/js/main.js` |
| Photos | `assets/img/` |
| PDF (grille des prix, chiffriers) | `assets/pdf/` |

Le menu de navigation et le pied de page sont **répétés dans chaque page**.
Si tu modifies un lien du menu, pense à le faire dans les 9 fichiers `.html`
(Claude Code peut le faire d'un coup).

---

## 4. Les modifications courantes

### Mettre à jour la grille des prix annuelle
C'est la mise à jour principale du site, une fois par an.

1. Remplacer le PDF : `assets/pdf/prix2025.pdf` → déposer le nouveau et
   adapter le nom du lien dans `outils.html` et dans le pied de page des 9 pages.
2. Dans `outils.html`, section `id="prix-terrain"` : mettre à jour l'année dans
   le titre et le texte « Évolution du marché – nos observations ».
3. Dans `outils.html`, section `id="indicateurs"` : le tableau des tendances
   (demande / offre) et les puces « Ce qui influence les évolutions en cours ».

### Ajouter ou retirer un collaborateur
Dans `identite.html`, deux endroits : la grille de vignettes (`class="person"`)
et la fiche détaillée plus bas (`class="bio"`). Puis dans `contact.html`, la
liste `class="contacts-list"`. La photo va dans `assets/img/team/`, au format
portrait (300×400 px environ).

### Ajouter un projet réalisé
Dans `realisations.html` : une vignette `class="proj"`. L'attribut
`data-gallery` contient la liste des photos séparées par des `|` — c'est ce qui
alimente la visionneuse au clic. Photos dans `assets/img/projets/`.

### Changer un texte
Cherche simplement la phrase dans les fichiers et modifie-la.

---

## 5. Publier en ligne

```bash
git add -A
git commit -m "Décris ta modification"
git push
```

Et c'est tout. Vercel détecte le changement et met le site à jour en une minute
environ. Pas besoin de compte Vercel ni d'accès à quoi que ce soit d'autre.

Si tu préfères, demande simplement à Claude Code : « publie mes modifications ».

**Vérifie toujours en local avant de publier** (section 2).

---

## 6. Règles à respecter

**Ne jamais inventer de contenu.** Tous les textes, chiffres et dates du site
proviennent du site d'origine ou de documents fournis par le bureau : les
500 expertises par an, l'activité depuis mai 2000, la grille publiée depuis 2001,
les biographies, les statuts des projets. Si une information manque, la demander
au bureau plutôt que de la reconstituer.

**Les mentions légales et l'arbitrage USPI** sont des textes juridiques repris
tels quels. Ne pas les reformuler.

**Les redirections** (`.htaccess` et `vercel.json`) font pointer les anciennes
adresses du site Joomla vers les nouvelles. Ne pas renommer les fichiers `.html`
sans adapter ces deux fichiers, sinon le référencement Google se casse.

---

## 7. Informations de référence

- **Raison sociale** : ANALYSES ET DEVELOPPEMENTS IMMOBILIERS Sàrl
- **Adresse** : Rue de la Tannerie 4Bis, 1227 Carouge, Suisse
- **Téléphone** : +41 22 307 88 00 — **E-mail** : info@expert-immo.ch
- **IDE / TVA** : CHE-110.312.016
- **Périmètre** : canton de Genève, district de Nyon, France voisine pour l'architecture

---

## 8. Ce qui reste à faire

Points connus, non traités à ce jour :

- **Le formulaire de contact** ouvre le logiciel de messagerie (`mailto:`).
  Il faudra le brancher sur un vrai service d'envoi.
- **Les 10 articles de presse** renvoient vers l'ancien site : leur contenu n'a
  pas été récupéré.
- **L'outil dynamique des prix depuis 2001** (filtres par commune et par année)
  et **la grille commune par commune** n'existent pas dans la nouvelle version.
- **Aucune mesure d'audience** : l'ancien Google Analytics est arrêté depuis 2023.
- **Photos** : les visuels d'origine plafonnent à 940×600 px.
- **Chloé Flainville** est indiquée « Architecte » sur sa fiche et « Architecte
  d'intérieur » sur la page CV de l'ancien site — à confirmer avec le bureau.

---

## 9. Une variante claire existe

Un second dossier, `~/expert-immo-refonte-clair`, contient **exactement le même
site en thème clair**. Seuls trois fichiers diffèrent (la feuille de style et
deux blocs de style internes) ; toutes les pages sont identiques.

Aperçus en ligne :
- Sombre — https://expert-immo-refonte.vercel.app
- Clair — https://expert-immo-refonte-clair.vercel.app

Le choix entre les deux n'est pas tranché. **Si les deux versions doivent vivre
en parallèle durablement, il vaut mieux les fusionner en un seul projet** avec
un attribut de thème, sinon chaque modification devra être faite deux fois.
