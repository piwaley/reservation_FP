/* ========================================
   Salle Manko - Ministère de la Fonction Publique
   Scripts JavaScript
   ======================================== */

// ===== VÉRIFIER SI L'UTILISATEUR EST CONNECTÉ =====
window.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    
    // Si pas connecté, rediriger vers la page de connexion
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    }
});

// ===== FONCTION DE DÉCONNEXION =====
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('username');
        window.location.href = 'login.html';
    }
}

// ===== FONCTION POUR AFFICHER/MASQUER LE MENU AVATAR =====
function toggleAvatarMenu() {
    const menu = document.getElementById('avatarMenu');
    if (menu.style.display === 'none' || menu.style.display === '') {
        menu.style.display = 'block';
    } else {
        menu.style.display = 'none';
    }
}

// Fermer le menu si on clique ailleurs
document.addEventListener('click', function(event) {
    const avatarButton = document.getElementById('avatarButton');
    const avatarMenu = document.getElementById('avatarMenu');
    
    if (avatarButton && avatarMenu) {
        if (!avatarButton.contains(event.target) && !avatarMenu.contains(event.target)) {
            avatarMenu.style.display = 'none';
        }
    }
});

// ===== AFFICHER L'ANNÉE AUTOMATIQUEMENT =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== FONCTION POUR METTRE À JOUR LA DATE ET L'HEURE =====
function updateDateTime() {
    const now = new Date();
    
    // Formater l'heure
    const time = now.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
    document.getElementById('currentTime').textContent = time;
    
    // Formater la date
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const date = now.toLocaleDateString('fr-FR', options);
    document.getElementById('currentDate').textContent = date;
}

// Mettre à jour toutes les secondes
setInterval(updateDateTime, 1000);
updateDateTime(); // Appel initial

// ===== VARIABLE POUR SUIVRE LE STATUT =====
let statutDisponible = true;

// ===== AFFICHER LA QUESTION DE RÉSERVATION SI DISPONIBLE =====
function updateReservationQuestion() {
    const reservationDiv = document.getElementById('reservationQuestion');
    if (statutDisponible) {
        reservationDiv.style.display = 'block';
    } else {
        reservationDiv.style.display = 'none';
    }
}

// ===== METTRE À JOUR L'AFFICHAGE DU STATUT =====
function updateStatusDisplay() {
    const statusDisplay = document.getElementById('statusDisplay');
    if (statutDisponible) {
        statusDisplay.innerHTML = `
            <div class="d-flex align-items-center mb-2">
                <div style="
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background-color: #198754;
                    box-shadow: 0 0 0 4px rgba(25, 135, 84, 0.15);
                    animation: pulse 2s ease-in-out infinite;
                    margin-right: 0.75rem;
                "></div>
                <span style="
                    font-weight: 700;
                    color: #198754;
                    font-size: 0.95rem;
                    letter-spacing: 0.5px;
                ">Disponible</span>
            </div>
            <p style="
                font-size: 0.85rem;
                color: #6c757d;
                margin: 0;
                padding-left: 1.5rem;
                font-style: italic;
            ">Aucune réunion programmée pour le moment</p>
        `;
    } else {
        statusDisplay.innerHTML = `
            <div class="d-flex align-items-center">
                <div style="
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background-color: #dc3545;
                    box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.15);
                    margin-right: 0.75rem;
                "></div>
                <span style="
                    font-weight: 700;
                    color: #dc3545;
                    font-size: 1rem;
                    letter-spacing: 0.5px;
                ">Indisponible</span>
            </div>
        `;
    }
}

// ===== INITIALISER L'AFFICHAGE DU STATUT ET LA RÉSERVATION =====
updateStatusDisplay();
updateReservationQuestion();

// ===== GALERIE VIRTUELLE =====
const galleryImages = [
    {
        url: 'img/salle1.png',
        title: 'Vue panoramique de la salle',
        description: 'Salle Manko avec table de conférence équipée et sièges ergonomiques pour 12 personnes'
    },
    {
        url: 'img/salle2.png',
        title: 'Configuration réunion',
        description: 'Vue de haut montrant la disposition optimale pour les réunions stratégiques'
    },
    {
        url: 'img/salle3.png',
        title: 'Espace de travail',
        description: 'Table de conférence moderne avec système d\'éclairage LED intégré'
    },
    {
        url: 'img/salle4.png',
        title: 'Vue latérale',
        description: 'Aperçu de l\'espace avec fenêtres naturelles et climatisation'
    }
];

let currentImageIndex = 0;

// ===== FONCTION POUR OUVRIR LA GALERIE =====
function openVirtualGallery() {
    const modal = document.getElementById('virtualGalleryModal');
    modal.classList.add('active');
    currentImageIndex = 0;
    updateGalleryImage();
}

// ===== FONCTION POUR FERMER LA GALERIE =====
function closeVirtualGallery() {
    const modal = document.getElementById('virtualGalleryModal');
    modal.classList.remove('active');
}

// ===== FONCTION POUR METTRE À JOUR L'IMAGE DE LA GALERIE =====
function updateGalleryImage() {
    const image = galleryImages[currentImageIndex];
    document.getElementById('galleryImage').src = image.url;
    document.getElementById('galleryTitle').textContent = image.title;
    document.getElementById('galleryDescription').textContent = image.description;
    document.getElementById('galleryCounter').textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    
    // Gérer les boutons prev/next
    document.getElementById('prevBtn').disabled = currentImageIndex === 0;
    document.getElementById('nextBtn').disabled = currentImageIndex === galleryImages.length - 1;
}

// ===== FONCTION POUR IMAGE PRÉCÉDENTE =====
function previousImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        updateGalleryImage();
    }
}

// ===== FONCTION POUR IMAGE SUIVANTE =====
function nextImage() {
    if (currentImageIndex < galleryImages.length - 1) {
        currentImageIndex++;
        updateGalleryImage();
    }
}

// ===== FERMER LA GALERIE AVEC LA TOUCHE ÉCHAP =====
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeVirtualGallery();
    }
});

// ===== NAVIGATION AVEC LES FLÈCHES DU CLAVIER =====
document.addEventListener('keydown', function(event) {
    const modal = document.getElementById('virtualGalleryModal');
    if (modal.classList.contains('active')) {
        if (event.key === 'ArrowLeft') {
            previousImage();
        } else if (event.key === 'ArrowRight') {
            nextImage();
        }
    }
});