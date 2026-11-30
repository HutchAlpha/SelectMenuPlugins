Ce projet est préparé pour l'oral sur Openclassroom (Faites passer une librairie jQuery vers React)

Si vous avez des difficulté a l'intaler ou a l'utiliser, n'hésitez pas a me contacter en privé
quentinboisset50470@gmail.com

L'objectif du projet est d'automatiser les selectmenu afin d'éviter de le recréer a la main, on va les appeler les selecteurs


# Premiére instalation
Pour votre premiére instalation du projet, voici comment le realiser : 

- sur le terminal , écrivez 
```bash
git clone "https://github.com/HutchAlpha/SelectMenuPlugins.git";
```

Cela permettra de telecharger le projet sans devoir créer votre dossier vous même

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


