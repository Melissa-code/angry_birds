# Angry Birds Smash

Ce projet est une version simplifiée du jeu **Angry Birds** créé en 2003 par 
le studio de jeu vidéo finlandais Rovio Entertainment (propriété de Sega). 
Le joueur lance un oiseau à l'aide d'un lance-pierre pour que les structures s'effondrent sur les ennemis cochons.

[Jouer en ligne](https://angry-bird-smash.netlify.app/)

### Aperçu

| | | |
|:---:|:---:|:---:|
| <img alt="Niveau 1-oiseau rouge" src="./src/assets/images/screens/screen_red.png" width="250"> | <img alt="Niveau 4-oiseau jaune" src="./src/assets/images/screens/screen_yellow.png" width="250"> | <img alt="Niveau 6-oiseau noir" src="./src/assets/images/screens/screen_black.png" width="250"> |
| <img alt="Niveau 8-oiseau bleu" src="./src/assets/images/screens/screen_blue.png" width="250"> | <img alt="Niveau 9-poule" src="./src/assets/images/screens/screen_white.png" width="250"> | <img alt="Message sur mobile" src="./src/assets/images/screens/screen_mobile.png" width="100">
| | | |

## 1. Contexte 

Ce jeu est réalisé dans un but pédagogique pour apprendre à manipuler un moteur de 
physique en deux dimensions et à gérer des rendus graphiques interactifs en 
JavaScript.

Il est développé en **JavaScript vanilla** et utilise le moteur 
physique **[Matter.js](https://brm.io/matter-js/)** pour gérer la gravité, 
les collisions et le mouvement des objets. 
Le rendu graphique est mis à jour dynamiquement dans un `<canvas>`.


## 2. Principales fonctionnalités 

### 2.1. Jeu basé sur la physique

- **Le lance-pierre (Slingshot)**: le joueur utilise un lance-pierre pour propulser 
les oiseaux afin que les structures s'effondrent sur leurs ennemis les cochons. 
Le joueur clique sur l'oiseau, le tire vers l'arrière pour régler l'angle et la puissance, puis le relâche pour le lancer.

- **Moteur physique en temps réel**: les structures en bois s'effondrent 
de manière réaliste en fonction des impacts et de la gravité.


### 2.2. Diversité des oiseaux

- **rouge** : classique sans pouvoir spécial 
- **jaune** : accélère en ligne droite
- **noir**  : explose sur commande (appuyer sur la touche "Espace" en plein vol)
- **bleu**  : se divise en trois petits oiseaux quand il entre en collision 
- **blanc** : pond un œuf explosif (appuyer sur la touche "Espace") et est 
propulsée vers le haut


### 2.3. Système de progression et score

- **Évaluation** : chaque cochon tombé au sol rapporte 100 points.

- **Mondes et thématiques** : les niveaux sont au nombre de 10 avec des décors 
différents et des configurations de plus en plus complexes.


## 3. Installation et lancement du jeu

Le projet utilise des CDN pour charger les bibliothèques nécessaires, il n'y a 
donc **aucune installation ou configuration complexe requise** 
(pas besoin de `npm install`).

Pour lancer le jeu localement :

1. Clonez ou téléchargez ce dépôt sur votre ordinateur.
2. Ouvrez le fichier `index.html` directement dans le navigateur web.
3. *Optionnel (recommandé):* sur VS Code, utiliser l'extension **Live Server** pour lancer le projet rapidement. 
4. Ouvrez le navigateur `http://127.0.0.1:5500/`


## 4. Technologies

- **[Matter.js](https://brm.io/matter-js/) (v0.19.0, version stable) :** 
C'est le moteur de physique 2D du projet. Il gère toute la partie invisible mais cruciale du jeu : 
la gravité, la vitesse de propulsion via le lance-pierre, les forces d'impact, 
les frictions entre les blocs et la détection des collisions.

Pour trouver les liens CDN: [cdnjs](https://cdnjs.com/) (bibliothèque publique qui héberge les fichiers de presque toutes les extensions JavaScript)


## 5. Fonctionnement technique (Architecture de Matter.js)

Pour structurer le jeu, j'ai utilisé les composants clés de Matter.js 
en les couplant avec p5.js:

- **L'Engine (moteur) :** c'est le cerveau du jeu. 
Il effectue tous les calculs mathématiques complexes: 
gravité, vitesse de frappe, forces lors des impacts.

- **Le World (monde) :** c'est la scène de théâtre. 
C'est l'espace virtuel dans lequel on ajoute tous les éléments du jeu.

- **Les Bodies (corps) :** ce sont les acteurs. 
Ce sont les formes physiques 
qui subissent les lois de la gravité (un cercle pour l'oiseau, des rectangles 
pour le sol et les blocs de la structure).

- **Le Rendu graphique :** utilisation du module `Render` par défaut de Matter.js
qui écoute le "cerveau" (l'Engine) et dessine les objets à l'écran 60 fois par seconde. 



