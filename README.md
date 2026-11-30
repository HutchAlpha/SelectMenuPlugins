Ce projet est préparé pour l'oral sur Openclassroom (Faites passer une librairie jQuery vers React)

## Objectif du plugin 

L'objectif du projet est d'automatiser les selectmenu afin d'éviter de le recréer a la main, on va les appeler les selecteurs


## Premiére instalation
voici comment l'utiliser sur votre projet, instaler le via npm : '

# Instaler le plugin
```bash
npm install select-menu-plugin-par-hutch
```


## Maintenant comment utiliser la logique du selecteur ?

D'abbord pour que le selecteurs fonctionne correctement, il faudra définir les donnée qui devront être affiché dans le selecteur

```
const donneeSelecteur = [
    'donnee0', 
    'donnee1', 
    'donnee2', 
    'donnee3'
];
```


## Côté Perso et/ou contributeurs

- sur le terminal , écrire : 

```bash
git clone "https://github.com/HutchAlpha/SelectMenuPlugins.git";
```

Cela permettra de telecharger le projet

- ensuite instalons REACT
```bash
npm create vite@latest my-react-app -- --template react;
```

# Lancer le Front

```bash
cd my-react-app
npm run dev
```

# Compilation du plugin

```bash
npm run build
```

# Se connecter a NPM + Publier

```bash
npm login
npm publish --access public
```

## Me contacter

Si vous avez des difficulté a l'intaler ou a l'utiliser, n'hésitez pas a me contacter en privé
quentinboisset50470@gmail.com
