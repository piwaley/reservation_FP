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

// ===== GESTION DU MENU AVATAR =====
function toggleAvatarMenu() {
    const menu = document.getElementById('avatarMenu');
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

// Fermer le menu si on clique ailleurs
document.addEventListener('click', function(event) {
    const menu = document.getElementById('avatarMenu');
    const avatar = document.getElementById('avatarButton');
    
    if (!avatar.contains(event.target) && !menu.contains(event.target)) {
        menu.style.display = 'none';
    }
});

// ===== MISE À JOUR DE LA DATE ET DE L'HEURE =====
function updateDateTime() {
    const now = new Date();
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    
    document.getElementById('currentTime').textContent = now.toLocaleTimeString('fr-FR', timeOptions);
    document.getElementById('currentDate').textContent = now.toLocaleDateString('fr-FR', dateOptions);
}

// ===== INITIALISATION DE LA DATE PAR DÉFAUT =====
function initializeDate() {
    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];
    document.getElementById('date').value = dateStr;
    document.getElementById('dateDebut').value = dateStr;
    
    // Date de fin par défaut : +2 jours
    const dateFin = new Date(today);
    dateFin.setDate(dateFin.getDate() + 2);
    document.getElementById('dateFin').value = dateFin.toISOString().split('T')[0];
}

// ===== GESTION DU BASCULEMENT ENTRE DATE UNIQUE ET PLUSIEURS JOURS =====
function toggleDateFields() {
    const typeJournee = document.getElementById('typeJournee').checked;
    const dateUniqueContainer = document.getElementById('dateUniqueContainer');
    const dateDebutContainer = document.getElementById('dateDebutContainer');
    const dateFinContainer = document.getElementById('dateFinContainer');
    const dateInput = document.getElementById('date');
    const dateDebutInput = document.getElementById('dateDebut');
    const dateFinInput = document.getElementById('dateFin');
    
    if (typeJournee) {
        // Afficher date unique
        dateUniqueContainer.style.display = 'block';
        dateDebutContainer.style.display = 'none';
        dateFinContainer.style.display = 'none';
        
        // Gérer les attributs required
        dateInput.required = true;
        dateDebutInput.required = false;
        dateFinInput.required = false;
    } else {
        // Afficher dates multiples
        dateUniqueContainer.style.display = 'none';
        dateDebutContainer.style.display = 'block';
        dateFinContainer.style.display = 'block';
        
        // Gérer les attributs required
        dateInput.required = false;
        dateDebutInput.required = true;
        dateFinInput.required = true;
        
        // Calculer le nombre de jours
        calculateNbJours();
    }
}

// ===== CALCULER LE NOMBRE DE JOURS =====
function calculateNbJours() {
    const dateDebut = document.getElementById('dateDebut').value;
    const dateFin = document.getElementById('dateFin').value;
    const nbJoursInfo = document.getElementById('nbJoursInfo');
    
    if (dateDebut && dateFin) {
        const debut = new Date(dateDebut);
        const fin = new Date(dateFin);
        const diffTime = fin - debut;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        if (diffDays > 0) {
            nbJoursInfo.textContent = `📊 ${diffDays} jour(s) de réservation`;
            nbJoursInfo.style.color = '#198754';
        } else {
            nbJoursInfo.textContent = '⚠️ La date de fin doit être après la date de début';
            nbJoursInfo.style.color = '#dc3545';
        }
    } else {
        nbJoursInfo.textContent = '';
    }
}

// Attacher les événements pour le calcul du nombre de jours
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('dateDebut').addEventListener('change', calculateNbJours);
    document.getElementById('dateFin').addEventListener('change', calculateNbJours);
});

// ===== GESTION DES STRUCTURES PARTICIPANTES =====
let structureCounter = 0;
const directionsDisponibles = [
    "Direction des Ressources Humaines",
    "Direction de la Réforme",
    "Direction du Travail",
    "Direction Administrative",
    "Cabinet du Ministre",
    "Direction des Affaires Juridiques",
    "Direction de la Formation",
    "Secrétariat Général"
];

function ajouterStructure() {
    structureCounter++;
    const container = document.getElementById('structuresContainer');
    
    const structureDiv = document.createElement('div');
    structureDiv.className = 'structure-item mb-2';
    structureDiv.id = `structure-${structureCounter}`;
    structureDiv.style.cssText = `
        display: flex;
        gap: 10px;
        align-items: center;
        padding: 10px;
        background: rgba(25, 135, 84, 0.05);
        border-radius: 10px;
        border: 1px solid rgba(25, 135, 84, 0.15);
    `;
    
    // Créer le select
    const select = document.createElement('select');
    select.className = 'form-select';
    select.name = `structure-${structureCounter}`;
    select.style.cssText = `
        flex: 1;
        border-radius: 10px;
        border: 2px solid rgba(25, 135, 84, 0.2);
        padding: 8px 12px;
    `;
    
    // Option par défaut
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Sélectionner une structure...';
    select.appendChild(defaultOption);
    
    // Ajouter toutes les directions
    directionsDisponibles.forEach(direction => {
        const option = document.createElement('option');
        option.value = direction;
        option.textContent = direction;
        select.appendChild(option);
    });
    
    // Bouton supprimer
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-sm';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.style.cssText = `
        background: rgba(220, 53, 69, 0.1);
        border: 2px solid #dc3545;
        color: #dc3545;
        border-radius: 8px;
        padding: 8px 12px;
        transition: all 0.3s;
    `;
    deleteBtn.onclick = function() {
        supprimerStructure(structureCounter);
    };
    deleteBtn.onmouseover = function() {
        this.style.backgroundColor = '#dc3545';
        this.style.color = 'white';
    };
    deleteBtn.onmouseout = function() {
        this.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
        this.style.color = '#dc3545';
    };
    
    structureDiv.appendChild(select);
    structureDiv.appendChild(deleteBtn);
    container.appendChild(structureDiv);
}

function supprimerStructure(id) {
    const element = document.getElementById(`structure-${id}`);
    if (element) {
        element.remove();
    }
}

// ===== RÉCUPÉRER LES STRUCTURES SUPPLÉMENTAIRES =====
function getStructuresSupplementaires() {
    const structures = [];
    const selects = document.querySelectorAll('#structuresContainer select');
    
    selects.forEach(select => {
        if (select.value) {
            structures.push(select.value);
        }
    });
    
    return structures;
}

// ===== GESTION DU FORMULAIRE =====
function handleSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('reservationForm');
    const typeReservation = document.querySelector('input[name="typeReservation"]:checked').value;
    
    // Préparer les données de base
    const formData = {
        typeReservation: typeReservation,
        heureDebut: form.heureDebut.value,
        heureFin: form.heureFin.value,
        direction: form.direction.value,
        objet: form.objet.value,
        nombrePersonnes: form.nombrePersonnes.value,
        observations: form.observations.value,
        structuresSupplementaires: getStructuresSupplementaires()
    };
    
    // Ajouter les dates selon le type
    if (typeReservation === 'journee') {
        formData.date = form.date.value;
        formData.dateDebut = null;
        formData.dateFin = null;
    } else {
        formData.date = null;
        formData.dateDebut = form.dateDebut.value;
        formData.dateFin = form.dateFin.value;
    }
    
    // Validation
    if (typeReservation === 'journee' && !formData.date) {
        alert('Veuillez sélectionner une date');
        return;
    }
    
    if (typeReservation === 'plusieurs-jours' && (!formData.dateDebut || !formData.dateFin)) {
        alert('Veuillez sélectionner les dates de début et de fin');
        return;
    }
    
    if (!formData.heureDebut || !formData.heureFin || !formData.direction || !formData.objet) {
        alert('Veuillez remplir tous les champs obligatoires');
        return;
    }
    
    // Vérifier que l'heure de fin est après l'heure de début
    if (formData.heureDebut >= formData.heureFin) {
        alert('L\'heure de fin doit être après l\'heure de début');
        return;
    }
    
    // Vérifier les dates pour plusieurs jours
    if (typeReservation === 'plusieurs-jours') {
        const debut = new Date(formData.dateDebut);
        const fin = new Date(formData.dateFin);
        
        if (fin < debut) {
            alert('La date de fin doit être après la date de début');
            return;
        }
        
        const diffDays = Math.ceil((fin - debut) / (1000 * 60 * 60 * 24)) + 1;
        if (diffDays > 7) {
            if (!confirm('Vous réservez la salle pour plus de 7 jours. Voulez-vous continuer ?')) {
                return;
            }
        }
    }
    
    // Afficher la modal de confirmation
    showConfirmation(formData);
}

// ===== AFFICHAGE DE LA MODAL DE CONFIRMATION =====
function showConfirmation(formData) {
    const modal = document.getElementById('confirmationModal');
    const detailsDiv = document.getElementById('confirmationDetails');
    
    let datesHTML = '';
    
    // Formater les dates
    if (formData.typeReservation === 'journee') {
        const date = new Date(formData.date + 'T00:00:00');
        const dateFormatted = date.toLocaleDateString('fr-FR', { 
            weekday: 'long', 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
        datesHTML = `📅 ${dateFormatted}`;
    } else {
        const dateDebut = new Date(formData.dateDebut + 'T00:00:00');
        const dateFin = new Date(formData.dateFin + 'T00:00:00');
        const dateDebutFormatted = dateDebut.toLocaleDateString('fr-FR', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
        const dateFinFormatted = dateFin.toLocaleDateString('fr-FR', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
        
        const diffDays = Math.ceil((dateFin - dateDebut) / (1000 * 60 * 60 * 24)) + 1;
        datesHTML = `📆 Du ${dateDebutFormatted} au ${dateFinFormatted} (${diffDays} jours)`;
    }
    
    // Structures participantes
    let structuresHTML = '';
    if (formData.structuresSupplementaires.length > 0) {
        structuresHTML = '<br><strong>Autres structures :</strong><br>';
        formData.structuresSupplementaires.forEach(structure => {
            structuresHTML += `• ${structure}<br>`;
        });
    }
    
    // Remplir les détails
    detailsDiv.innerHTML = `
        <p style="font-size: 0.85rem; color: #2c3e50; margin: 0; text-align: left;">
            <strong>📍 Direction principale :</strong><br>${formData.direction}${structuresHTML}<br>
            <strong>📝 Objet :</strong><br>${formData.objet}<br>
            ${datesHTML}<br>
            🕐 ${formData.heureDebut} - ${formData.heureFin}
            ${formData.nombrePersonnes ? '<br>👥 ' + formData.nombrePersonnes + ' participants' : ''}
        </p>
    `;
    
    // Afficher la modal
    modal.style.display = 'flex';
    
    // Stocker les données pour utilisation ultérieure
    window.reservationData = formData;
}

// ===== REDIRECTION VERS LE PLANNING =====
function redirectToPlanning() {
    // Ici on pourrait envoyer les données à un backend
    console.log('Réservation confirmée:', window.reservationData);
    
    // Rediriger vers le planning
    window.location.href = 'planning.html';
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Mettre à jour l'année dans le footer
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // Initialiser et mettre à jour l'heure
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Initialiser la date par défaut
    initializeDate();
    
    // Attacher l'événement de soumission du formulaire
    document.getElementById('reservationForm').addEventListener('submit', handleSubmit);
});
