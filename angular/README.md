# 🏛️ Salle Manko - Application Angular 14

Application Angular pour la gestion de la salle de réunion Manko du Ministère de la Fonction Publique, du Travail et de la Réforme du Service public.

## 📋 Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Structure du projet](#structure-du-projet)
- [Utilisation](#utilisation)
- [Configuration](#configuration)
- [Déploiement](#déploiement)

---

## ✨ Fonctionnalités

### 🔐 Authentification
- Système de connexion sécurisé
- Gestion de session avec `sessionStorage`
- Protection des routes avec `AuthGuard`
- Déconnexion avec confirmation
- Avatar utilisateur avec menu déroulant

### 📅 Gestion de la salle
- Affichage du statut (disponible/occupée)
- Planning des réservations
- Système de réservation
- Visite virtuelle 360°

### 🎨 Interface utilisateur
- Design moderne avec glass morphism
- Fond noir étoilé
- Couleurs de la charte : #198754, #ffc107, #dc3545
- Responsive (optimisé tablette 11 pouces)
- Interface tactile

---

## 🔧 Prérequis

- **Node.js** : version 14.x ou supérieure
- **npm** : version 6.x ou supérieure
- **Angular CLI** : version 14.x

```bash
# Installer Angular CLI globalement
npm install -g @angular/cli@14
```

---

## 📦 Installation

### 1. Copier les fichiers

Copiez tous les fichiers de ce dossier dans votre projet Angular :

```bash
src/
├── app/
│   ├── services/
│   ├── guards/
│   ├── components/
│   ├── app.module.ts
│   └── app.component.ts
├── environments/
└── ...
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Vérifier package.json

Assurez-vous que les dépendances sont bien installées :

```json
{
  "@angular/core": "^14.0.0",
  "@angular/router": "^14.0.0",
  "@angular/forms": "^14.0.0",
  "bootstrap": "^5.3.0",
  "rxjs": "~7.5.0"
}
```

---

## 📁 Structure du projet

```
src/app/
├── services/
│   └── auth.service.ts              # Service d'authentification
│
├── guards/
│   └── auth.guard.ts                # Protection des routes
│
├── components/
│   ├── login/                       # Page de connexion
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   │
│   ├── avatar-menu/                 # Menu avatar déconnexion
│   │   ├── avatar-menu.component.ts
│   │   ├── avatar-menu.component.html
│   │   └── avatar-menu.component.css
│   │
│   ├── home/                        # Page d'accueil
│   ├── planning/                    # Planning des réservations
│   └── reservation/                 # Formulaire de réservation
│
├── app.module.ts                    # Module principal
└── app.component.ts                 # Composant racine
```

---

## 🚀 Utilisation

### Démarrer le serveur de développement

```bash
ng serve
```

L'application sera accessible sur : **http://localhost:4200**

### Construire pour la production

```bash
ng build --configuration production
```

Les fichiers seront générés dans le dossier `dist/`.

### Identifiants de test

| Utilisateur | Mot de passe |
|-------------|--------------|
| admin | admin123 |
| manko | manko2024 |
| ministere | ministere2024 |

---

## ⚙️ Configuration

### 1. Environnements

Les variables d'environnement sont dans `src/environments/` :

**environment.ts** (développement)
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:4200/api',
  sessionTimeout: 30 * 60 * 1000, // 30 minutes
};
```

**environment.prod.ts** (production)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://votre-domaine.com/api',
  sessionTimeout: 30 * 60 * 1000,
};
```

### 2. Routes

Les routes sont définies dans `app.module.ts` :

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'home', 
    component: HomeComponent,
    canActivate: [AuthGuard]  // ✅ Route protégée
  },
  // ...
];
```

### 3. Service d'authentification

**Modifier les utilisateurs** dans `auth.service.ts` :

```typescript
login(username: string, password: string): boolean {
  const validUsers = [
    { username: 'votre_user', password: 'votre_pass' },
    // Ajoutez vos utilisateurs ici
  ];
  // ...
}
```

### 4. Intégrer avec un backend

Remplacer la validation locale par un appel API :

```typescript
import { HttpClient } from '@angular/common/http';

constructor(private http: HttpClient, private router: Router) {}

login(username: string, password: string): Observable<boolean> {
  return this.http.post<{token: string}>('/api/auth/login', {
    username,
    password
  }).pipe(
    map(response => {
      sessionStorage.setItem('authToken', response.token);
      sessionStorage.setItem('isLoggedIn', 'true');
      return true;
    })
  );
}
```

---

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans les fichiers CSS de chaque composant :

```css
/* Couleurs principales */
--color-primary: #198754;    /* Vert */
--color-secondary: #ffc107;  /* Jaune/Or */
--color-danger: #dc3545;     /* Rouge */
```

### Avatar

Modifier l'apparence dans `avatar-menu.component.css` :

```css
.avatar {
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, #198754 0%, #25a55e 100%);
  border: 3px solid rgba(255, 193, 7, 0.5);
}
```

---

## 🌐 Déploiement

### Sur un serveur web classique

```bash
# 1. Construire l'application
ng build --configuration production

# 2. Copier le contenu de dist/ sur votre serveur
# Les fichiers sont dans dist/salle-manko-angular/
```

### Configuration serveur

Créer un fichier `.htaccess` (Apache) :

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

Ou pour Nginx :

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Sur tablette (déploiement local)

Pour déployer sur une tablette 11 pouces :

```bash
# 1. Build en mode production
ng build --configuration production

# 2. Copier les fichiers sur un serveur HTTP local
# Exemple avec http-server
npm install -g http-server
cd dist/salle-manko-angular
http-server -p 8080
```

---

## 🔒 Sécurité

### Recommandations

1. **Ne jamais stocker de mots de passe en clair**
   - Utilisez un backend sécurisé
   - Hashage des mots de passe

2. **Utiliser HTTPS en production**
   - Certificat SSL/TLS obligatoire

3. **Tokens JWT**
   - Implémenter une authentification par token
   - Expiration automatique

4. **Protection CSRF**
   - Tokens anti-CSRF pour les formulaires

### Exemple avec JWT

```typescript
// Dans auth.service.ts
login(username: string, password: string): Observable<boolean> {
  return this.http.post<{token: string}>('/api/login', {
    username,
    password
  }).pipe(
    map(response => {
      // Stocker le token JWT
      sessionStorage.setItem('jwt_token', response.token);
      return true;
    })
  );
}

// Intercepteur HTTP pour ajouter le token
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = sessionStorage.getItem('jwt_token');
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    return next.handle(req);
  }
}
```

---

## 📱 Responsive

L'application est optimisée pour :

- 📱 **Tablette 11 pouces** (1024x768 et similaires)
- 💻 **Desktop** (1920x1080 et supérieur)
- 📲 **Mobile** (responsive complet)

Breakpoints définis :

```css
/* Tablette */
@media (max-width: 768px) { ... }

/* Mobile */
@media (max-width: 576px) { ... }
```

---

## 🐛 Débogage

### Problèmes courants

**1. Routes ne fonctionnent pas**
- Vérifier `app.module.ts` : `RouterModule.forRoot(routes)`
- Vérifier `.htaccess` ou configuration serveur

**2. AuthGuard bloque tout**
- Vérifier `sessionStorage.getItem('isLoggedIn')`
- Console : `sessionStorage.clear()` pour réinitialiser

**3. Styles non appliqués**
- Vérifier import Bootstrap dans `angular.json`
- Vérifier chemins des fichiers CSS

**4. Images non chargées**
- Vérifier le dossier `src/assets/`
- Vérifier `angular.json` section `assets`

### Mode debug

```typescript
// Dans auth.service.ts
login(username: string, password: string): boolean {
  console.log('Tentative de connexion:', username);
  const success = /* ... */;
  console.log('Résultat:', success);
  return success;
}
```

---

## 📞 Support

Pour toute question :

1. Consultez le fichier [INTEGRATION.md](./INTEGRATION.md)
2. Vérifiez la console du navigateur (F12)
3. Consultez la documentation Angular : https://angular.io

---

## 📄 Licence

© 2026 Ministère de la Fonction Publique, du Travail et de la Réforme du Service public.
Tous droits réservés.

---

## ✅ Checklist de mise en production

- [ ] Tests unitaires passés
- [ ] Build production sans erreurs
- [ ] Variables d'environnement configurées
- [ ] Backend API configuré
- [ ] HTTPS activé
- [ ] Authentification sécurisée (JWT)
- [ ] Tests sur tablette 11 pouces
- [ ] Tests responsive mobile/desktop
- [ ] Performance optimisée (Lighthouse > 90)
- [ ] Sauvegarde de la base de données

---

**Développé avec ❤️ pour le Ministère**
