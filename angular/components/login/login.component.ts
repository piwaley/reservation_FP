import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Si déjà connecté, rediriger vers l'accueil
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/home']);
    }
  }

  /**
   * Gère la soumission du formulaire de connexion
   */
  onSubmit(): void {
    // Validation
    if (!this.username || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Tentative de connexion
    setTimeout(() => {
      const success = this.authService.login(this.username, this.password);

      if (success) {
        // Récupérer l'URL de redirection ou aller à l'accueil
        const redirectUrl = sessionStorage.getItem('redirectUrl') || '/home';
        sessionStorage.removeItem('redirectUrl');
        
        this.router.navigate([redirectUrl]);
      } else {
        this.errorMessage = 'Identifiants incorrects. Veuillez réessayer.';
        this.isLoading = false;
      }
    }, 500); // Simuler un délai de connexion
  }

  /**
   * Réinitialise le message d'erreur lors de la saisie
   */
  onInputChange(): void {
    if (this.errorMessage) {
      this.errorMessage = '';
    }
  }
}
