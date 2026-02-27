import { Component, OnInit, HostListener } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-avatar-menu',
  templateUrl: './avatar-menu.component.html',
  styleUrls: ['./avatar-menu.component.css']
})
export class AvatarMenuComponent implements OnInit {
  showMenu: boolean = false;
  username: string | null = null;
  userInitials: string = '?';
  sessionDuration: string = '';

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    // S'abonner aux changements d'utilisateur
    this.authService.currentUser$.subscribe(user => {
      this.username = user;
      this.userInitials = this.authService.getUserInitials();
    });

    // Mettre à jour la durée de session
    this.updateSessionDuration();
    setInterval(() => {
      this.updateSessionDuration();
    }, 60000); // Mise à jour toutes les minutes
  }

  /**
   * Bascule l'affichage du menu
   */
  toggleMenu(): void {
    this.showMenu = !this.showMenu;
  }

  /**
   * Ferme le menu
   */
  closeMenu(): void {
    this.showMenu = false;
  }

  /**
   * Gère la déconnexion
   */
  onLogout(): void {
    this.closeMenu();
    this.authService.logout(true);
  }

  /**
   * Met à jour la durée de la session
   */
  private updateSessionDuration(): void {
    this.sessionDuration = this.authService.getSessionDuration();
  }

  /**
   * Ferme le menu si clic à l'extérieur
   */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInside = target.closest('.avatar-menu-container');
    
    if (!clickedInside && this.showMenu) {
      this.closeMenu();
    }
  }
}
