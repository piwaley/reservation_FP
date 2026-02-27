// Environnement de développement
export const environment = {
  production: false,
  appName: 'Salle Manko',
  apiUrl: 'http://localhost:4200/api', // URL de votre API backend
  sessionTimeout: 30 * 60 * 1000, // 30 minutes en millisecondes
  defaultRedirectUrl: '/home',
  colors: {
    primary: '#198754',
    secondary: '#ffc107',
    danger: '#dc3545'
  }
};
