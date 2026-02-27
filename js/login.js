// ===== AFFICHER L'ANNÉE =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== FONCTION POUR BASCULER L'AFFICHAGE DU MOT DE PASSE =====
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('toggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}

// ===== FONCTION POUR AFFICHER UN MESSAGE D'ERREUR =====
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    errorText.textContent = message;
    errorDiv.classList.remove('d-none');
    
    // Masquer le message après 4 secondes
    setTimeout(() => {
        errorDiv.classList.add('d-none');
    }, 4000);
}

// ===== GESTION DU FORMULAIRE DE CONNEXION =====
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const submitBtn = document.getElementById('submitBtn');
    
    // Validation
    if (!username || !password) {
        showError('Veuillez remplir tous les champs');
        return;
    }
    
    // Désactiver le bouton et afficher un loader
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Connexion en cours...';
    
    // Simulation d'une connexion (1 seconde)
    setTimeout(() => {
        // Pour la démo, accepter n'importe quel identifiant/mot de passe
        // Dans un vrai système, il faudrait vérifier avec un backend
        if (username && password) {
            // Stocker l'état de connexion
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('username', username);
            
            // Rediriger vers la page d'accueil
            window.location.href = 'index.html';
        } else {
            showError('Identifiant ou mot de passe incorrect');
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-sign-in-alt me-2"></i>Se connecter';
        }
    }, 1000);
});

// ===== VÉRIFIER SI L'UTILISATEUR EST DÉJÀ CONNECTÉ =====
window.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    
    // Si déjà connecté, rediriger vers l'accueil
    if (isLoggedIn === 'true') {
        window.location.href = 'index.html';
    }
});

// ===== PERMETTRE LA SOUMISSION AVEC LA TOUCHE ENTRÉE =====
document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }
});
