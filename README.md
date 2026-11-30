Ce projet est préparé pour l'oral sur Openclassroom (Faites passer une librairie jQuery vers React)

## Objectif du plugin 

L'objectif du projet est d'automatiser les selectmenu afin d'éviter de le recréer a la main, on va les appeler les selecteurs


## Premiére instalation
voici comment l'utiliser sur votre projet, instaler le via npm : '

# Instaler le plugin
```bash
npm install select-menu-plugin-par-hutch
```

# Update le plugin
```bash
npm install select-menu-plugin-par-hutch@latest
```

## Maintenant comment utiliser la logique du selecteur ?

Dans votre projet, insérez cet extrait de code et modifiez-le à votre guise :

```jsx
import { SelectMenuPlugins } from 'select-menu-plugin-par-hutch';
import 'select-menu-plugin-par-hutch/style.css'; // Le CSS est pas obligatoire ! 

function App() {
  const donneeSelecteur = ['donnee0', 'donnee1', 'donnee2', 'donnee3']; // Donnée Mock , a modifier en fonction de vos besoins

  const handleSelect = (valeurChoisie) => {
    console.log('Option sélectionnée :', valeurChoisie);
  };

  return (
      <SelectMenuPlugins
        className = ''
        options={donneeSelecteur}
        placeholder="Sélectionner une option"
        onChange={handleSelect}
      />
  );
}

export default App;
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
