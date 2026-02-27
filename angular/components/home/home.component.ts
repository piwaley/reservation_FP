import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  currentDateTime: Date = new Date();
  salleStatus: 'disponible' | 'occupee' = 'disponible';

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Mise à jour de l'heure toutes les secondes
    setInterval(() => {
      this.currentDateTime = new Date();
    }, 1000);

    // Vérifier le statut de la salle (simulé)
    this.checkSalleStatus();
  }

  /**
   * Vérifie le statut de la salle
   */
  checkSalleStatus(): void {
    const hour = new Date().getHours();
    // Simuler une occupation entre 9h et 17h
    this.salleStatus = (hour >= 9 && hour < 17) ? 'occupee' : 'disponible';
  }

  /**
   * Navigation vers le planning
   */
  goToPlanning(): void {
    this.router.navigate(['/planning']);
  }

  /**
   * Navigation vers la réservation
   */
  goToReservation(): void {
    this.router.navigate(['/reservation']);
  }

  /**
   * Formate la date
   */
  formatDate(date: Date): string {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Formate l'heure
   */
  formatTime(date: Date): string {
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
}
