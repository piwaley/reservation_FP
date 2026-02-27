# 📦 Guide d'intégration Angular 14 - Salle Manko

## 🎯 Vue d'ensemble

Ce dossier contient tous les fichiers Angular 14 nécessaires pour intégrer le système d'authentification et de gestion de la salle Manko dans votre projet Angular existant.

---

## 📂 Structure des fichiers

```
/html/angular/
├── services/
│   └── auth.service.ts          # Service d'authentification
├── guards/
│   └── auth.guard.ts            # Protection des routes
├── components/
│   ├── login/
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   ├── avatar-menu/
│   │   ├── avatar-menu.component.ts
│   │   ├── avatar-menu.component.html
│   │   └── avatar-menu.component.css
│   ├── home/
│   │   └── home.component.ts
│   ├── planning/
│   │   └── (à créer selon vos besoins)
│   └── reservation/
│       └── (à créer selon vos besoins)
├── app.module.ts                # Module principal
├── app.component.ts             # Composant racine
└── INTEGRATION.md              # Ce fichier
```

---

## 🚀 Étapes d'intégration

### **1. Prérequis**

Assurez-vous que votre projet utilise :
- ✅ Angular 14+
- ✅ TypeScript 4.6+
- ✅ RxJS 7+
- ✅ Bootstrap 5 (optionnel, pour les styles)

### **2. Installation des dépendances**

```bash
# Si vous utilisez npm
npm install @angular/router@14 rxjs@7

# Si vous utilisez yarn
yarn add @angular/router@14 rxjs@7
```

### **3. Copier les fichiers**

Copiez tous les fichiers de `/html/angular/` dans votre projet Angular :

```bash
# Structure recommandée dans votre projet
src/
├── app/
│   ├── services/
│   │   └── auth.service.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── components/
│   │   ├── login/
│   │   ├── avatar-menu/
│   │   ├── home/
│   │   ├── planning/
│   │   └── reservation/
│   ├── app.module.ts
│   └── app.component.ts
```

### **4. Mettre à jour app.module.ts**

Si vous avez déjà un `app.module.ts`, fusionnez-le avec le fichier fourni :

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

// Importez les nouveaux services et guards
import { AuthService } from './services/auth.service';
import { AuthGuard } from './guards/auth.guard';

// Importez les nouveaux composants
import { LoginComponent } from './components/login/login.component';
import { AvatarMenuComponent } from './components/avatar-menu/avatar-menu.component';
// ... autres imports

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'home', 
    component: HomeComponent,
    canActivate: [AuthGuard]  // Protection par AuthGuard
  },
  // ... autres routes
];

@NgModule({
  declarations: [
    // Ajoutez vos nouveaux composants
    LoginComponent,
    AvatarMenuComponent,
    // ... autres composants
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    AuthService,
    AuthGuard
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

### **5. Utiliser le composant Avatar dans vos pages**

Dans vos composants (Home, Planning, Reservation), ajoutez l'avatar dans le template HTML :

```html
<!-- Dans votre header -->
<header>
  <div class="container">
    <div class="d-flex justify-content-between align-items-center">
      <div>
        <!-- Votre logo et titre -->
      </div>
      
      <!-- Avatar de déconnexion -->
      <app-avatar-menu></app-avatar-menu>
    </div>
  </div>
</header>
```

### **6. Configurer les assets**

Assurez-vous que vos images sont accessibles :

```json
// angular.json
{
  "projects": {
    "votre-projet": {
      "architect": {
        "build": {
          "options": {
            "assets": [
              "src/favicon.ico",
              "src/assets",
              {
                "glob": "**/*",
                "input": "src/html/img",
                "output": "/img"
              }
            ]
          }
        }
      }
    }
  }
}
```

### **7. Styles globaux**

Ajoutez Bootstrap dans `angular.json` (si nécessaire) :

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

## 🔐 Utilisation du service d'authentification

### **Dans vos composants**

```typescript
import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

export class MonComposant {
  constructor(private authService: AuthService) {}

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // Obtenir le nom d'utilisateur
  getUsername(): string | null {
    return this.authService.getCurrentUsername();
  }

  // Se déconnecter
  logout(): void {
    this.authService.logout();
  }
}
```

### **Avec les Observables**

```typescript
import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

export class MonComposant implements OnInit {
  isAuthenticated$ = this.authService.isAuthenticated$;
  currentUser$ = this.authService.currentUser$;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.isAuthenticated$.subscribe(isAuth => {
      console.log('Utilisateur authentifié:', isAuth);
    });

    this.currentUser$.subscribe(user => {
      console.log('Utilisateur actuel:', user);
    });
  }
}
```

---

## 🛡️ Protéger vos routes

Le `AuthGuard` protège automatiquement les routes. Ajoutez simplement `canActivate: [AuthGuard]` :

```typescript
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  
  // Routes protégées
  { 
    path: 'home', 
    component: HomeComponent,
    canActivate: [AuthGuard]  // ✅ Protégé
  },
  { 
    path: 'planning', 
    component: PlanningComponent,
    canActivate: [AuthGuard]  // ✅ Protégé
  }
];
```

---

## 👤 Identifiants de test

Le système inclut 3 comptes de test :

| Utilisateur | Mot de passe |
|-------------|--------------|
| `admin` | `admin123` |
| `manko` | `manko2024` |
| `ministere` | `ministere2024` |

### **Modifier les identifiants**

Éditez le fichier `auth.service.ts` :

```typescript
login(username: string, password: string): boolean {
  const validUsers = [
    { username: 'votre_user', password: 'votre_pass' },
    // ... ajoutez vos utilisateurs
  ];
  // ...
}
```

---

## 🎨 Personnalisation des styles

### **Couleurs du projet**

Les couleurs sont définies dans les fichiers CSS :

```css
/* Vert principal */
--color-primary: #198754;

/* Jaune/Or */
--color-secondary: #ffc107;

/* Rouge */
--color-danger: #dc3545;
```

### **Modifier l'avatar**

Dans `avatar-menu.component.css` :

```css
.avatar {
  background: linear-gradient(135deg, #198754 0%, #25a55e 100%);
  border: 3px solid rgba(255, 193, 7, 0.5);
  /* Modifiez selon vos besoins */
}
```

---

## 🔧 Configuration avancée

### **Stockage persistant**

Par défaut, le système utilise `sessionStorage`. Pour utiliser `localStorage` (persistance entre les sessions) :

```typescript
// Dans auth.service.ts
// Remplacez tous les appels à sessionStorage par localStorage

// Avant
sessionStorage.setItem('isLoggedIn', 'true');

// Après
localStorage.setItem('isLoggedIn', 'true');
```

### **Intégration avec un backend**

Modifiez la méthode `login()` dans `auth.service.ts` :

```typescript
import { HttpClient } from '@angular/common/http';

login(username: string, password: string): Observable<boolean> {
  return this.http.post<{token: string}>('/api/auth/login', {
    username,
    password
  }).pipe(
    map(response => {
      sessionStorage.setItem('authToken', response.token);
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('username', username);
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(username);
      return true;
    }),
    catchError(() => of(false))
  );
}
```

### **Timeout de session**

Ajoutez un timeout automatique :

```typescript
// Dans auth.service.ts
private sessionTimeout = 30 * 60 * 1000; // 30 minutes

constructor(private router: Router) {
  this.checkAuthentication();
  this.startSessionTimer();
}

private startSessionTimer(): void {
  setTimeout(() => {
    if (this.isLoggedIn()) {
      alert('Votre session a expiré. Veuillez vous reconnecter.');
      this.logout(false);
    }
  }, this.sessionTimeout);
}
```

---

## 📱 Responsive et Tablette

Les composants sont optimisés pour tablette 11 pouces :

```css
/* Breakpoint pour tablette */
@media (max-width: 768px) {
  .avatar {
    width: 40px;
    height: 40px;
  }
}
```

---

## 🐛 Débogage

### **Problème : Redirection infinie**

Vérifiez que votre route par défaut n'entre pas en conflit :

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  // PAS { path: '', component: HomeComponent }
];
```

### **Problème : Guard ne fonctionne pas**

Assurez-vous que le `AuthGuard` est bien fourni dans `app.module.ts` :

```typescript
providers: [
  AuthService,
  AuthGuard  // ✅ Important !
]
```

### **Problème : Styles non appliqués**

Vérifiez que Bootstrap est bien importé dans `angular.json` ou `styles.css`.

---

## 📞 Support

Pour toute question ou problème d'intégration :

1. Vérifiez que tous les fichiers sont bien copiés
2. Vérifiez la console du navigateur pour les erreurs
3. Assurez-vous que les routes sont correctement configurées
4. Testez avec les identifiants fournis

---

## ✅ Checklist d'intégration

- [ ] Fichiers copiés dans le bon dossier
- [ ] `app.module.ts` mis à jour
- [ ] Routes configurées avec `AuthGuard`
- [ ] `<app-avatar-menu>` ajouté dans les headers
- [ ] Bootstrap importé (si utilisé)
- [ ] Assets (images) accessibles
- [ ] Test de connexion réussi
- [ ] Test de déconnexion réussi
- [ ] Navigation entre pages fonctionnelle

---

## 🎉 Prochaines étapes

Une fois l'intégration terminée, vous pouvez :

1. Personnaliser les styles selon votre charte graphique
2. Ajouter d'autres fonctionnalités au service d'authentification
3. Intégrer avec votre API backend
4. Ajouter des rôles et permissions utilisateur
5. Implémenter une gestion des erreurs plus robuste

---

**Bonne intégration ! 🚀**
