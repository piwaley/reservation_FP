# 🚀 Guide de démarrage rapide - Angular 14

## ⚡ Installation en 5 minutes

### Étape 1 : Vérifier les prérequis

```bash
# Vérifier Node.js (version 14+)
node --version

# Vérifier npm
npm --version

# Installer Angular CLI 14
npm install -g @angular/cli@14
```

---

### Étape 2 : Créer un nouveau projet Angular

```bash
# Créer un nouveau projet
ng new salle-manko --routing --style=css

# Accéder au projet
cd salle-manko
```

**Lors de la création, répondez :**
- ✅ Would you like to add Angular routing? **Yes**
- ✅ Which stylesheet format would you like to use? **CSS**

---

### Étape 3 : Copier les fichiers Angular

Copiez tous les fichiers du dossier `/html/angular/` dans votre projet :

```bash
# Structure à créer
src/
├── app/
│   ├── services/
│   │   └── auth.service.ts          # ← Copier
│   ├── guards/
│   │   └── auth.guard.ts            # ← Copier
│   ├── components/
│   │   ├── login/                   # ← Copier
│   │   ├── avatar-menu/             # ← Copier
│   │   └── home/                    # ← Copier
│   ├── app.module.ts                # ← Remplacer
│   └── app.component.ts             # ← Remplacer
├── environments/
│   ├── environment.ts               # ← Copier
│   └── environment.prod.ts          # ← Copier
└── index.html                       # ← Remplacer
```

---

### Étape 4 : Installer Bootstrap

```bash
npm install bootstrap@5.3.0
```

**Puis ajouter dans `angular.json` :**

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
],
"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]
```

---

### Étape 5 : Copier les images

Créez le dossier et copiez vos images :

```bash
# Créer le dossier
mkdir -p src/assets/img

# Copier le logo du ministère
cp /html/img/logo-ministere.png src/assets/img/
```

**Puis dans `angular.json`, section `assets` :**

```json
"assets": [
  "src/favicon.ico",
  "src/assets",
  {
    "glob": "**/*",
    "input": "src/assets/img",
    "output": "/img"
  }
]
```

---

### Étape 6 : Lancer l'application

```bash
# Démarrer le serveur de développement
ng serve

# Ou avec un port spécifique
ng serve --port 4200
```

**Accéder à l'application :** http://localhost:4200

---

### Étape 7 : Se connecter

Utilisez un des identifiants de test :

| Utilisateur | Mot de passe |
|-------------|--------------|
| `admin` | `admin123` |
| `manko` | `manko2024` |
| `ministere` | `ministere2024` |

---

## 🎯 Vérification rapide

### ✅ Checklist

- [ ] Node.js installé (v14+)
- [ ] Angular CLI installé (v14)
- [ ] Projet créé avec `ng new`
- [ ] Fichiers Angular copiés
- [ ] Bootstrap installé
- [ ] Images copiées
- [ ] `ng serve` démarre sans erreur
- [ ] Connexion fonctionnelle
- [ ] Avatar de déconnexion visible

---

## 🐛 Problèmes fréquents

### Erreur : "Cannot find module '@angular/core'"

```bash
# Réinstaller les dépendances
rm -rf node_modules
npm install
```

### Erreur : "Router outlet is not activated"

Vérifiez que `app.component.ts` contient :

```typescript
template: '<router-outlet></router-outlet>'
```

### Erreur : Images non chargées

Vérifiez les chemins dans `angular.json` :

```json
"assets": [
  "src/favicon.ico",
  "src/assets"
]
```

### Erreur : Bootstrap styles not applied

Vérifiez l'import dans `angular.json` :

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
]
```

---

## 📦 Build de production

```bash
# Construction pour la production
ng build --configuration production

# Les fichiers sont dans dist/salle-manko/
```

---

## 🔧 Commandes utiles

```bash
# Démarrer le serveur
ng serve

# Build de production
ng build --prod

# Générer un composant
ng generate component nom-composant

# Générer un service
ng generate service nom-service

# Générer un guard
ng generate guard nom-guard

# Nettoyer le cache
ng cache clean
```

---

## 📱 Test sur tablette

Pour tester sur une tablette 11 pouces :

```bash
# Option 1 : Serveur local accessible par IP
ng serve --host 0.0.0.0 --port 4200

# Accéder depuis la tablette
# http://[IP-DE-VOTRE-PC]:4200

# Option 2 : Build et serveur HTTP
ng build --configuration production
cd dist/salle-manko
npx http-server -p 8080
```

---

## 🎨 Personnalisation rapide

### Changer les couleurs

Dans chaque fichier `.css` de composant :

```css
/* Vert principal */
background: linear-gradient(135deg, #198754 0%, #25a55e 100%);

/* Jaune/Or */
border: 3px solid rgba(255, 193, 7, 0.5);

/* Rouge */
color: #dc3545;
```

### Ajouter un utilisateur

Dans `auth.service.ts` :

```typescript
const validUsers = [
  { username: 'admin', password: 'admin123' },
  { username: 'nouveau', password: 'motdepasse' }, // ← Ajouter ici
];
```

---

## 📞 Besoin d'aide ?

1. Consultez [README.md](./README.md) pour la documentation complète
2. Consultez [INTEGRATION.md](./INTEGRATION.md) pour l'intégration détaillée
3. Vérifiez la console du navigateur (F12)
4. Vérifiez les logs du serveur Angular

---

## ✨ Prochaines étapes

Une fois l'application lancée :

1. ✅ Tester la connexion avec les 3 comptes
2. ✅ Tester la navigation entre pages
3. ✅ Tester la déconnexion
4. ✅ Personnaliser les couleurs
5. ✅ Ajouter vos propres utilisateurs
6. ✅ Intégrer avec votre backend
7. ✅ Déployer sur tablette

---

**Temps estimé total : 15-20 minutes** ⏱️

**Bonne chance ! 🎉**
