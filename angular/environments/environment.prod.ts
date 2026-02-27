// Environnement de production
export const environment = {
  production: true,
  appName: 'Salle Manko',
  apiUrl: 'https://votre-domaine.com/api', // URL de votre API backend en production
  sessionTimeout: 30 * 60 * 1000, // 30 minutes en millisecondes
  defaultRedirectUrl: '/home',
  colors: {
    primary: '#198754',
    secondary: '#ffc107',
    danger: '#dc3545'
  }
};
