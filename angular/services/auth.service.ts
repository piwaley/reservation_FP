import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<string | null>(this.getStoredUsername());
  public currentUser$: Observable<string | null> = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    // Vérifier l'authentification au démarrage
    this.checkAuthentication();
  }

  /**
   * Vérifie si l'utilisateur a un token valide
   */
  private hasToken(): boolean {
    return sessionStorage.getItem('isLoggedIn') === 'true';
  }

  /**
   * Récupère le nom d'utilisateur stocké
   */
  private getStoredUsername(): string | null {
    return sessionStorage.getItem('username');
  }

  /**
   * Vérifie l'état d'authentification
   */
  private checkAuthentication(): void {
    const isLoggedIn = this.hasToken();
    this.isAuthenticatedSubject.next(isLoggedIn);
    
    if (isLoggedIn) {
      this.currentUserSubject.next(this.getStoredUsername());
    }
  }

  /**
   * Connexion de l'utilisateur
   * @param username - Nom d'utilisateur
   * @param password - Mot de passe
   * @returns true si la connexion réussit
   */
  login(username: string, password: string): boolean {
    // Identifiants par défaut (à adapter selon vos besoins)
    const validUsers = [
      { username: 'admin', password: 'admin123' },
      { username: 'manko', password: 'manko2024' },
      { username: 'ministere', password: 'ministere2024' }
    ];

    const user = validUsers.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      // Stocker les informations de session
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('username', username);
      sessionStorage.setItem('loginTime', new Date().toISOString());

      // Mettre à jour les observables
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(username);

      return true;
    }

    return false;
  }

  /**
   * Déconnexion de l'utilisateur
   * @param showConfirm - Afficher la confirmation (par défaut: true)
   */
  logout(showConfirm: boolean = true): void {
    const performLogout = () => {
      // Supprimer toutes les données de session
      sessionStorage.removeItem('isLoggedIn');
      sessionStorage.removeItem('username');
      sessionStorage.removeItem('loginTime');
      sessionStorage.clear();

      // Mettre à jour les observables
      this.isAuthenticatedSubject.next(false);
      this.currentUserSubject.next(null);

      // Rediriger vers la page de connexion
      this.router.navigate(['/login']);
    };

    if (showConfirm) {
      if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        performLogout();
      }
    } else {
      performLogout();
    }
  }

  /**
   * Vérifie si l'utilisateur est connecté
   */
  isLoggedIn(): boolean {
    return this.hasToken();
  }

  /**
   * Récupère le nom d'utilisateur actuel
   */
  getCurrentUsername(): string | null {
    return this.getStoredUsername();
  }

  /**
   * Récupère les initiales de l'utilisateur pour l'avatar
   */
  getUserInitials(): string {
    const username = this.getCurrentUsername();
    if (!username) return '?';
    
    return username.charAt(0).toUpperCase();
  }

  /**
   * Récupère la durée de la session
   */
  getSessionDuration(): string {
    const loginTime = sessionStorage.getItem('loginTime');
    if (!loginTime) return 'N/A';

    const start = new Date(loginTime);
    const now = new Date();
    const diff = now.getTime() - start.getTime();

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
      return `${hours}h ${minutes}min`;
    }
    return `${minutes}min`;
  }
}
