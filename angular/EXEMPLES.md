# 💡 Exemples d'utilisation - Angular 14

Ce fichier contient des exemples pratiques pour utiliser le système d'authentification dans vos composants Angular.

---

## 🔐 Exemples avec AuthService

### 1. Vérifier si l'utilisateur est connecté

```typescript
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-mon-composant',
  template: `
    <div *ngIf="isLoggedIn">
      <p>Bienvenue, vous êtes connecté !</p>
    </div>
    <div *ngIf="!isLoggedIn">
      <p>Veuillez vous connecter.</p>
    </div>
  `
})
export class MonComposant implements OnInit {
  isLoggedIn: boolean = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
  }
}
```

---

### 2. Afficher le nom d'utilisateur

```typescript
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user-info',
  template: `
    <div class="user-info">
      <h3>Bonjour {{ username || 'Invité' }} !</h3>
      <p>Session active depuis {{ sessionDuration }}</p>
    </div>
  `
})
export class UserInfoComponent implements OnInit {
  username: string | null = null;
  sessionDuration: string = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.username = this.authService.getCurrentUsername();
    this.sessionDuration = this.authService.getSessionDuration();
    
    // Mettre à jour toutes les minutes
    setInterval(() => {
      this.sessionDuration = this.authService.getSessionDuration();
    }, 60000);
  }
}
```

---

### 3. Utiliser les Observables (Méthode recommandée)

```typescript
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  template: `
    <header>
      <div *ngIf="isAuthenticated$ | async">
        <p>Connecté en tant que : {{ currentUser$ | async }}</p>
        <button (click)="logout()">Déconnexion</button>
      </div>
      <div *ngIf="!(isAuthenticated$ | async)">
        <a routerLink="/login">Se connecter</a>
      </div>
    </header>
  `
})
export class HeaderComponent implements OnInit {
  isAuthenticated$: Observable<boolean>;
  currentUser$: Observable<string | null>;

  constructor(private authService: AuthService) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.currentUser$ = this.authService.currentUser$;
  }

  ngOnInit(): void {
    // S'abonner aux changements si besoin
    this.isAuthenticated$.subscribe(isAuth => {
      console.log('État authentification changé:', isAuth);
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
```

---

### 4. Créer un formulaire de connexion personnalisé

```typescript
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-custom-login',
  template: `
    <div class="login-form">
      <h2>Connexion</h2>
      
      <form (ngSubmit)="onLogin()">
        <div class="form-group">
          <label>Utilisateur</label>
          <input 
            type="text" 
            [(ngModel)]="credentials.username"
            name="username"
            required
          />
        </div>

        <div class="form-group">
          <label>Mot de passe</label>
          <input 
            type="password" 
            [(ngModel)]="credentials.password"
            name="password"
            required
          />
        </div>

        <div class="error" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>

        <button type="submit" [disabled]="isLoading">
          {{ isLoading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
    </div>
  `
})
export class CustomLoginComponent {
  credentials = {
    username: '',
    password: ''
  };
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    this.isLoading = true;
    this.errorMessage = '';

    // Simuler un délai réseau
    setTimeout(() => {
      const success = this.authService.login(
        this.credentials.username,
        this.credentials.password
      );

      if (success) {
        this.router.navigate(['/home']);
      } else {
        this.errorMessage = 'Identifiants incorrects';
        this.isLoading = false;
      }
    }, 500);
  }
}
```

---

### 5. Protéger une route programmatiquement

```typescript
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-protected-page',
  template: `
    <div class="protected-content">
      <h1>Page protégée</h1>
      <p>Cette page est accessible uniquement aux utilisateurs connectés.</p>
    </div>
  `
})
export class ProtectedPageComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Vérification manuelle (en plus du Guard)
    if (!this.authService.isLoggedIn()) {
      console.log('Accès non autorisé, redirection...');
      this.router.navigate(['/login']);
    }
  }
}
```

---

## 🛡️ Exemples avec AuthGuard

### 1. Configuration basique dans les routes

```typescript
import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: 'public',
    component: PublicComponent
    // Pas de guard = accessible à tous
  },
  {
    path: 'private',
    component: PrivateComponent,
    canActivate: [AuthGuard] // ✅ Protégé
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard] // ✅ Protégé
  }
];
```

---

### 2. Protéger plusieurs routes enfants

```typescript
const routes: Routes = [
  {
    path: 'app',
    canActivate: [AuthGuard], // Protection du parent
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'settings', component: SettingsComponent }
      // Toutes les routes enfants sont protégées
    ]
  }
];
```

---

### 3. Créer un Guard personnalisé avec rôles

```typescript
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const username = this.authService.getCurrentUsername();
    
    // Seul 'admin' peut accéder
    if (username === 'admin') {
      return true;
    }

    // Redirection vers l'accueil
    this.router.navigate(['/home']);
    alert('Accès réservé aux administrateurs');
    return false;
  }
}

// Utilisation dans les routes
const routes: Routes = [
  {
    path: 'admin-panel',
    component: AdminPanelComponent,
    canActivate: [AuthGuard, AdminGuard] // Double protection
  }
];
```

---

## 🎨 Exemples d'interface utilisateur

### 1. Menu de navigation avec authentification

```typescript
import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-nav',
  template: `
    <nav class="navbar">
      <div class="nav-brand">Salle Manko</div>
      
      <ul class="nav-menu">
        <li><a routerLink="/home">Accueil</a></li>
        
        <ng-container *ngIf="isAuthenticated$ | async">
          <li><a routerLink="/planning">Planning</a></li>
          <li><a routerLink="/reservation">Réserver</a></li>
        </ng-container>
      </ul>

      <div class="nav-actions">
        <div *ngIf="isAuthenticated$ | async; else loginButton">
          <span>{{ currentUser$ | async }}</span>
          <button (click)="logout()" class="btn-logout">
            Déconnexion
          </button>
        </div>
        
        <ng-template #loginButton>
          <a routerLink="/login" class="btn-login">
            Se connecter
          </a>
        </ng-template>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #198754 0%, #25a55e 100%);
      color: white;
    }
    .nav-menu {
      display: flex;
      list-style: none;
      gap: 1.5rem;
    }
    .nav-menu a {
      color: white;
      text-decoration: none;
    }
    .btn-logout, .btn-login {
      padding: 0.5rem 1rem;
      border: 2px solid white;
      border-radius: 8px;
      background: transparent;
      color: white;
      cursor: pointer;
    }
  `]
})
export class NavComponent {
  isAuthenticated$: Observable<boolean>;
  currentUser$: Observable<string | null>;

  constructor(private authService: AuthService) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.currentUser$ = this.authService.currentUser$;
  }

  logout(): void {
    this.authService.logout();
  }
}
```

---

### 2. Composant d'affichage conditionnel

```typescript
import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard">
      <h1>Tableau de bord</h1>

      <!-- Contenu pour utilisateurs connectés -->
      <div *ngIf="authService.isLoggedIn(); else guestContent">
        <div class="welcome">
          <h2>Bienvenue {{ authService.getCurrentUsername() }} !</h2>
          <p>Session : {{ authService.getSessionDuration() }}</p>
        </div>

        <div class="dashboard-cards">
          <div class="card">
            <h3>Mes réservations</h3>
            <p>Vous avez 3 réservations à venir</p>
          </div>
          <div class="card">
            <h3>Planning</h3>
            <p>Voir le planning complet</p>
          </div>
        </div>
      </div>

      <!-- Contenu pour invités -->
      <ng-template #guestContent>
        <div class="guest-message">
          <h2>Accès restreint</h2>
          <p>Veuillez vous connecter pour accéder au tableau de bord.</p>
          <a routerLink="/login" class="btn-primary">
            Se connecter
          </a>
        </div>
      </ng-template>
    </div>
  `
})
export class DashboardComponent {
  constructor(public authService: AuthService) {}
}
```

---

### 3. Composant de profil utilisateur

```typescript
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user-profile',
  template: `
    <div class="profile-card">
      <div class="profile-avatar">
        {{ initials }}
      </div>
      
      <div class="profile-info">
        <h3>{{ username }}</h3>
        <p class="session-info">
          Connecté depuis {{ sessionDuration }}
        </p>
      </div>

      <div class="profile-actions">
        <button (click)="logout()" class="btn-danger">
          Déconnexion
        </button>
      </div>
    </div>
  `,
  styles: [`
    .profile-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem;
      background: white;
      border-radius: 15px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .profile-avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      background: linear-gradient(135deg, #198754 0%, #25a55e 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 2rem;
      font-weight: bold;
      margin-bottom: 1rem;
    }
    .profile-info {
      text-align: center;
      margin-bottom: 1.5rem;
    }
    .session-info {
      color: #6c757d;
      font-size: 0.9rem;
    }
    .btn-danger {
      padding: 0.5rem 1.5rem;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
  `]
})
export class UserProfileComponent implements OnInit {
  username: string | null = null;
  initials: string = '';
  sessionDuration: string = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.username = this.authService.getCurrentUsername();
    this.initials = this.authService.getUserInitials();
    this.updateSessionDuration();

    // Mise à jour toutes les minutes
    setInterval(() => {
      this.updateSessionDuration();
    }, 60000);
  }

  updateSessionDuration(): void {
    this.sessionDuration = this.authService.getSessionDuration();
  }

  logout(): void {
    this.authService.logout();
  }
}
```

---

## 🔄 Exemples de redirections

### 1. Redirection après connexion

```typescript
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login-redirect',
  template: `...`
})
export class LoginRedirectComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(username: string, password: string): void {
    const success = this.authService.login(username, password);

    if (success) {
      // Récupérer l'URL de redirection sauvegardée
      const redirectUrl = sessionStorage.getItem('redirectUrl') || '/home';
      sessionStorage.removeItem('redirectUrl');
      
      this.router.navigate([redirectUrl]);
    }
  }
}
```

---

### 2. Redirection conditionnelle basée sur le rôle

```typescript
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-smart-login',
  template: `...`
})
export class SmartLoginComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(username: string, password: string): void {
    const success = this.authService.login(username, password);

    if (success) {
      // Redirection selon l'utilisateur
      if (username === 'admin') {
        this.router.navigate(['/admin-panel']);
      } else if (username === 'manko') {
        this.router.navigate(['/planning']);
      } else {
        this.router.navigate(['/home']);
      }
    }
  }
}
```

---

## 🚨 Gestion des erreurs

### 1. Intercepteur HTTP avec authentification

```typescript
import { Injectable } from '@angular/core';
import { 
  HttpInterceptor, 
  HttpRequest, 
  HttpHandler, 
  HttpEvent,
  HttpErrorResponse 
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(
    req: HttpRequest<any>, 
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    
    // Ajouter le token si disponible
    const token = sessionStorage.getItem('authToken');
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Non autorisé - déconnecter
          console.log('Session expirée');
          this.authService.logout(false);
          this.router.navigate(['/login']);
        }
        return throwError(() => error);
      })
    );
  }
}

// Dans app.module.ts
import { HTTP_INTERCEPTORS } from '@angular/common/http';

@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ]
})
export class AppModule { }
```

---

## 💾 Exemples de stockage

### 1. Passer de sessionStorage à localStorage

```typescript
// Dans auth.service.ts

// Remplacer toutes les occurrences de sessionStorage par localStorage

// AVANT (session temporaire)
sessionStorage.setItem('isLoggedIn', 'true');
sessionStorage.getItem('username');

// APRÈS (persistance entre sessions)
localStorage.setItem('isLoggedIn', 'true');
localStorage.getItem('username');
```

---

### 2. Stockage hybride (Remember Me)

```typescript
export class AuthService {
  login(username: string, password: string, rememberMe: boolean = false): boolean {
    const validUser = this.validateUser(username, password);

    if (validUser) {
      const storage = rememberMe ? localStorage : sessionStorage;
      
      storage.setItem('isLoggedIn', 'true');
      storage.setItem('username', username);
      storage.setItem('loginTime', new Date().toISOString());

      return true;
    }
    return false;
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true' ||
           sessionStorage.getItem('isLoggedIn') === 'true';
  }
}
```

---

## 🎯 Résumé des bonnes pratiques

✅ **À FAIRE :**
- Utiliser les Observables pour réagir aux changements d'état
- Protéger les routes sensibles avec AuthGuard
- Valider l'authentification côté backend également
- Gérer les erreurs de connexion
- Afficher des messages clairs à l'utilisateur
- Utiliser HTTPS en production

❌ **À ÉVITER :**
- Stocker des mots de passe en clair
- Faire confiance uniquement au frontend
- Oublier de gérer les cas d'erreur
- Laisser des tokens actifs indéfiniment
- Négliger la sécurité CSRF

---

**Besoin d'autres exemples ? Consultez les fichiers README.md et INTEGRATION.md** 📚
