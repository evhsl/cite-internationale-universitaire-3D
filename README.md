# La Cité universitaire de Paris en 3D

Maquette 3D interactive de la Cité internationale universitaire de Paris : 44 maisons, le parc, le périphérique et le quartier alentour.

- **Vue du ciel** : tourner autour du campus, cliquer sur une maison.
- **À pied** : se promener dans les allées et s'arrêter devant chaque maison.
- **Visite guidée**, **nuit**, **plan** et frise pour **remonter le temps** de 1925 à 2027.

## Voir la maquette

La page charge ses données par le réseau : ouvrir `index.html` d'un double-clic ne suffit pas. Depuis ce dossier :

```sh
python3 -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

### GitHub Pages

*Settings → Pages → Deploy from a branch*, choisir la branche `main` et le dossier `/ (root)`.

Une connexion internet est nécessaire : three.js r147 vient de jsDelivr et la police Jost de Google Fonts.

## Modifier

`index.html` est généré. Modifier les fichiers de `src/`, puis :

```sh
sh build.sh
```

| Fichier | Contenu |
| --- | --- |
| `src/head.html` | Page, styles et crédits |
| `src/data.js` | Fiches des maisons |
| `src/app.js` | Panneau, frise, visite guidée |
| `src/mat.js` | Matériaux et textures |
| `src/houses.js`, `trio.js`, `lot2.js` à `lot8.js` | Architecture des maisons |
| `src/relief.js` | Fenêtres en relief, vues de près |
| `src/parc.js` | Haies, clôtures, escaliers, mobilier, passerelles |
| `src/alentours.js` | Quartier autour du campus et ponts |
| `src/plan.js` | Plan et repères au sol |
| `src/walk.js` | Promenade à pied |
| `src/scene.js` | Scène, caméra, lumière, étiquettes |

| Données | Contenu |
| --- | --- |
| `campus.json` | Emprises, bâtiments voisins, arbres, lampadaires, voies |
| `terrain.json`, `ground.jpg` | Relief et sol |
| `parc.json` | Haies, murets, clôtures, escaliers, mobilier |
| `alentours.json`, `alentours.jpg` | Quartier simplifié |
| `walk.json` | Allées et points d'arrêt |
| `neerlandais.json` | Collège néerlandais |
| `tex/` | Textures |

Les scripts qui ont préparé les données à partir des sources IGN et OpenStreetMap ne sont pas inclus.

## Limites

- C'est une reconstitution, pas un relevé. Emprises, hauteurs et relief viennent de données publiques ; les façades sont dessinées d'après des photos et des plans, et certaines faces arrière sont déduites.
- Les fresques et décors sont des évocations. Les œuvres d'art du parc sont signalées par des stèles neutres.
- La maison des étudiants chinois est représentée d'après un projet annoncé pour 2027.

## Sources et licences

Voir [LICENCES.md](LICENCES.md). Les crédits affichés dans la page doivent rester visibles.
