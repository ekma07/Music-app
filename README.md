### PurePlay Tune Maker

Lecteur de musique web moderne, simple et accessible. Il lit une playlist de morceaux distants, affiche la pochette, le titre/l'artiste, met à jour la barre de progression en temps réel et prend en charge des commandes clavier.

### Fonctionnalités

- **Lecture/Pause, Suivant/Précédent**
- **Barre de progression** avec seek par clic et mise à jour fluide (requestAnimationFrame)
- **Temps courant / durée** formatés mm:ss
- **Volume** réglable par slider et clavier
- **Playlist interactive** (sélection par clic, état actif)
- **Raccourcis clavier**: Espace (lecture/pause), Flèches gauche/droite (−/+5s), Flèches haut/bas (volume ±5%), M (mute), N/P (suivant/précédent), Home/End (début/fin)
- **Accessibilité**: landmarks sémantiques (`header`, `main`, `footer`, `figure`), `progressbar` ARIA synchronisé, `aria-pressed` sur Lecture, styles `:focus-visible`, texte masqué pour lecteurs d'écran

### Pile technique

- **HTML5/CSS3/JS** sans dépendances
- Audios hébergés (SoundHelix) pour démonstration

### Structure du projet

```
Music-app/
  index.html      # Structure sémantique, ARIA
  style.css       # Styles, focus-visible, responsive
  script.js       # Logique lecteur, clavier, ARIA sync, playlist
```

### Démarrage rapide

1. Cloner/télécharger ce dossier
2. Servir en local (évite restrictions file:// et autoplay)

```bash
# Exemple avec npx (Windows/macOS/Linux)
npx serve .

# ou Python 3
python -m http.server 8080
```

3. Ouvrir `http://localhost:3000` (ou `8080` selon la commande) et cliquer sur ▶

### Utilisation

- Cliquer sur un élément de la playlist pour charger et jouer la piste
- Cliquer dans la barre de progression pour se déplacer dans le morceau
- Utiliser les **raccourcis clavier** listés ci-dessus pour contrôler la lecture

### Notes d’accessibilité

- Le bouton Lecture/Pause expose `aria-pressed` et un `aria-label` dynamique (Lire/Pause)
- La barre de progression expose `role="progressbar"` et met à jour `aria-valuemin/max/now` et `aria-valuetext`
- Les styles `:focus-visible` rendent la navigation clavier explicite

### Limitations connues

- Les URLs d’exemple peuvent changer/être indisponibles; remplacez-les si besoin
- L’autoplay est soumis aux politiques des navigateurs; un clic utilisateur peut être requis

### Personnalisation

- Remplacez le tableau `songs` dans `script.js` par vos propres pistes (titre, artiste, couverture, URL audio)
- Ajustez les couleurs/animations dans `style.css`

### Courte spécification du projet

- **Objectif**: Fournir un lecteur audio web minimal, esthétique, accessible et sans dépendances
- **Entrées**: Tableau `songs` contenant `{ title, artist, cover, audio }`
- **Comportements**:
  - Charger une piste sélectionnée et synchroniser l’UI (titre, artiste, cover)
  - Gérer lecture/pause/suivant/précédent et répéter la playlist en boucle
  - Rafraîchir la progression et les temps en continu (rAF), permettre le seek par clic
  - Gérer volume et mute; exposer commandes clavier pour contrôle fin
  - Maintenir les attributs ARIA (`progressbar`, `aria-pressed`, `aria-label`) à jour
- **Contraintes**:
  - Aucune dépendance externe; compatibilité moderne (Chrome, Edge, Firefox)
  - Navigation clavier complète; focus visible; libellés/états ARIA synchronisés
  - Code lisible et séparé (HTML/CSS/JS), pas de reformatage inutile

### Licence

Usage libre pour projet démo ou personnel. Remplacez les médias par les vôtres pour un usage public.
