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

// ===== DONNÉES DE RÉSERVATIONS =====
const reservations = [
    {
        id: 1,
        direction: 'Direction des Ressources Humaines',
        debut: '09:00',
        fin: '11:00',
        date: '2026-02-24',
        objet: 'Réunion de coordination RH',
        color: '#198754'
    },
    {
        id: 2,
        direction: 'Direction de la Réforme',
        debut: '14:00',
        fin: '16:00',
        date: '2026-02-24',
        objet: 'Présentation du nouveau projet',
        color: '#0d6efd'
    },
    {
        id: 3,
        direction: 'Direction du Travail',
        debut: '10:00',
        fin: '12:00',
        date: '2026-02-25',
        objet: 'Atelier de formation',
        color: '#dc3545'
    },
    {
        id: 4,
        direction: 'Direction Administrative',
        debut: '15:00',
        fin: '17:00',
        date: '2026-02-26',
        objet: 'Réunion budgétaire',
        color: '#ffc107'
    },
    {
        id: 5,
        direction: 'Cabinet du Ministre',
        debut: '09:00',
        fin: '10:30',
        date: '2026-02-27',
        objet: 'Briefing hebdomadaire',
        color: '#6610f2'
    },
    {
        id: 6,
        direction: 'Direction des Ressources Humaines',
        debut: '13:00',
        fin: '15:00',
        date: '2026-02-27',
        objet: 'Entretiens de recrutement',
        color: '#198754'
    }
];

// ===== VARIABLES GLOBALES =====
let currentWeekStart = getStartOfWeek(new Date());
let currentMonth = new Date();
let selectedPeriod = 'semaine';
const heures = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

// ===== FONCTIONS UTILITAIRES =====
function getStartOfWeek(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
}

function getWeekDays(startDate) {
    const days = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);
        days.push(date);
    }
    return days;
}

function getMonthDays(date) {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const days = [];
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    
    for (let i = 0; i < startDay; i++) {
        const prevDate = new Date(year, month, -i);
        days.unshift(prevDate);
    }
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
        days.push(new Date(year, month, i));
    }
    
    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
        days.push(new Date(year, month + 1, i));
    }
    
    return days;
}

function formatDate(date) {
    return date.toLocaleDateString('fr-FR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

function formatTime(date) {
    return date.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
}

function formatDateShort(date) {
    return date.toLocaleDateString('fr-FR', { 
        weekday: 'short', 
        day: 'numeric',
        month: 'short'
    });
}

function formatMonthYear(date) {
    return date.toLocaleDateString('fr-FR', { 
        month: 'long',
        year: 'numeric'
    });
}

function formatDateKey(date) {
    return date.toISOString().split('T')[0];
}

function getReservationsForDate(date) {
    const dateKey = formatDateKey(date);
    return reservations.filter(r => r.date === dateKey);
}

function getReservationsForDateTime(date, hour) {
    const dateKey = formatDateKey(date);
    const hourNum = parseInt(hour.split(':')[0]);
    
    return reservations.filter(r => {
        if (r.date !== dateKey) return false;
        
        const startHour = parseInt(r.debut.split(':')[0]);
        const endHour = parseInt(r.fin.split(':')[0]);
        const endMinute = parseInt(r.fin.split(':')[1]);
        
        if (hourNum >= startHour && hourNum < endHour) return true;
        if (hourNum === endHour && endMinute > 0) return true;
        
        return false;
    });
}

// ===== MISE À JOUR DE L'HEURE =====
function updateDateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent = formatTime(now);
    document.getElementById('currentDate').textContent = formatDate(now);
}

// ===== NAVIGATION =====
function previousWeek() {
    if (selectedPeriod === 'semaine') {
        const newDate = new Date(currentWeekStart);
        newDate.setDate(newDate.getDate() - 7);
        currentWeekStart = newDate;
    } else {
        const newDate = new Date(currentMonth);
        newDate.setMonth(newDate.getMonth() - 1);
        currentMonth = newDate;
    }
    renderCalendar();
}

function nextWeek() {
    if (selectedPeriod === 'semaine') {
        const newDate = new Date(currentWeekStart);
        newDate.setDate(newDate.getDate() + 7);
        currentWeekStart = newDate;
    } else {
        const newDate = new Date(currentMonth);
        newDate.setMonth(newDate.getMonth() + 1);
        currentMonth = newDate;
    }
    renderCalendar();
}

function todayWeek() {
    if (selectedPeriod === 'semaine') {
        currentWeekStart = getStartOfWeek(new Date());
    } else {
        currentMonth = new Date();
    }
    renderCalendar();
}

function setPeriod(period) {
    selectedPeriod = period;
    
    const btnSemaine = document.getElementById('btnSemaine');
    const btnMois = document.getElementById('btnMois');
    
    if (period === 'semaine') {
        btnSemaine.style.backgroundColor = '#198754';
        btnMois.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
    } else {
        btnSemaine.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        btnMois.style.backgroundColor = '#198754';
    }
    
    renderCalendar();
}

// ===== RENDU CALENDRIER SEMAINE =====
function renderWeekCalendar() {
    const weekDays = getWeekDays(currentWeekStart);
    const calendarContainer = document.getElementById('calendarContainer');
    
    let html = `
        <div class="card shadow-lg" style="
            background-color: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 193, 7, 0.2);
            border-radius: 20px;
        ">
            <div class="card-header text-white" style="
                background-color: #198754;
                border-radius: 20px 20px 0 0;
                border-bottom: 3px solid rgba(255, 193, 7, 0.5);
                padding: 15px 20px;
            ">
                <div class="d-flex justify-content-between align-items-center">
                    <h5 class="mb-0 fw-bold">
                        <i class="fas fa-calendar me-2"></i>
                        Agenda hebdomadaire
                    </h5>
                    <span class="badge" style="
                        background-color: rgba(255, 193, 7, 0.9);
                        color: #000;
                        font-size: 0.9rem;
                        padding: 8px 15px;
                        border-radius: 10px;
                    ">
                        ${reservations.length} réservation${reservations.length > 1 ? 's' : ''}
                    </span>
                </div>
            </div>
            <div class="card-body p-0" style="overflow-x: auto;">
                <table class="table table-bordered mb-0" style="min-width: 800px;">
                    <thead>
                        <tr>
                            <th style="
                                width: 80px;
                                background-color: rgba(255, 193, 7, 0.1);
                                border-right: 2px solid rgba(255, 193, 7, 0.3);
                                font-weight: bold;
                                text-align: center;
                                color: #2c3e50;
                            ">Heure</th>
    `;
    
    weekDays.forEach(day => {
        const isToday = formatDateKey(day) === formatDateKey(new Date());
        const parts = formatDateShort(day).split(' ');
        
        html += `
            <th class="text-center p-2" style="
                background-color: ${isToday ? 'rgba(25, 135, 84, 0.15)' : 'rgba(255, 193, 7, 0.05)'};
                border-bottom: ${isToday ? '3px solid #198754' : '2px solid rgba(255, 193, 7, 0.2)'};
                font-weight: bold;
                color: ${isToday ? '#198754' : '#2c3e50'};
                font-size: 0.85rem;
            ">
                <div>${parts[0]}</div>
                <div style="font-size: 1rem; margin-top: 2px;">${parts[1]}</div>
                ${isToday ? '<div style="font-size: 0.65rem; color: #198754; font-weight: bold;">AUJOURD\'HUI</div>' : ''}
            </th>
        `;
    });
    
    html += '</tr></thead><tbody>';
    
    heures.forEach(heure => {
        html += `
            <tr>
                <td style="
                    background-color: rgba(255, 193, 7, 0.05);
                    border-right: 2px solid rgba(255, 193, 7, 0.3);
                    font-weight: bold;
                    text-align: center;
                    color: #2c3e50;
                    font-size: 0.85rem;
                    vertical-align: middle;
                ">${heure}</td>
        `;
        
        weekDays.forEach(day => {
            const isToday = formatDateKey(day) === formatDateKey(new Date());
            const reservs = getReservationsForDateTime(day, heure);
            
            html += `
                <td style="
                    background-color: ${isToday ? 'rgba(25, 135, 84, 0.02)' : 'white'};
                    padding: 4px;
                    vertical-align: top;
                    height: 60px;
                ">
            `;
            
            reservs.forEach(res => {
                const startHour = parseInt(res.debut.split(':')[0]);
                const currentHour = parseInt(heure.split(':')[0]);
                
                if (startHour === currentHour) {
                    const directionShort = res.direction.split(' ').slice(0, 2).join(' ');
                    const objetShort = res.objet.length > 25 ? res.objet.substring(0, 25) + '...' : res.objet;
                    
                    html += `
                        <div class="reservation-card" style="
                            background-color: ${res.color}20;
                            border: 2px solid ${res.color};
                            border-radius: 6px;
                            padding: 4px 6px;
                            font-size: 0.7rem;
                            margin-bottom: 2px;
                            cursor: pointer;
                            transition: all 0.2s;
                        ">
                            <div class="d-flex align-items-center mb-1">
                                <i class="fas fa-building me-1" style="color: ${res.color}; font-size: 10px;"></i>
                                <strong style="color: ${res.color}; font-size: 0.65rem;">${directionShort}</strong>
                            </div>
                            <div style="color: #495057; font-size: 0.6rem; margin-bottom: 2px;">${objetShort}</div>
                            <div class="d-flex align-items-center" style="color: ${res.color}; font-weight: bold; font-size: 0.65rem;">
                                <i class="fas fa-clock me-1" style="font-size: 9px;"></i>
                                ${res.debut}-${res.fin}
                            </div>
                        </div>
                    `;
                }
            });
            
            html += '</td>';
        });
        
        html += '</tr>';
    });
    
    html += '</tbody></table></div></div>';
    
    calendarContainer.innerHTML = html;
}

// ===== RENDU CALENDRIER MOIS =====
function renderMonthCalendar() {
    const monthDays = getMonthDays(currentMonth);
    const calendarContainer = document.getElementById('calendarContainer');
    
    let html = `
        <div class="card shadow-lg" style="
            background-color: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 193, 7, 0.2);
            border-radius: 20px;
        ">
            <div class="card-header text-white" style="
                background-color: #198754;
                border-radius: 20px 20px 0 0;
                border-bottom: 3px solid rgba(255, 193, 7, 0.5);
                padding: 15px 20px;
            ">
                <div class="d-flex justify-content-between align-items-center">
                    <h5 class="mb-0 fw-bold text-capitalize">
                        <i class="fas fa-calendar me-2"></i>
                        ${formatMonthYear(currentMonth)}
                    </h5>
                    <span class="badge" style="
                        background-color: rgba(255, 193, 7, 0.9);
                        color: #000;
                        font-size: 0.9rem;
                        padding: 8px 15px;
                        border-radius: 10px;
                    ">
                        ${reservations.length} réservation${reservations.length > 1 ? 's' : ''}
                    </span>
                </div>
            </div>
            <div class="card-body p-3">
                <div class="row g-0 mb-2">
    `;
    
    ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].forEach((jour, index) => {
        html += `
            <div class="col text-center p-2" style="
                background-color: rgba(255, 193, 7, 0.1);
                font-weight: bold;
                font-size: 0.85rem;
                color: #2c3e50;
                border-right: ${index < 6 ? '1px solid rgba(255, 193, 7, 0.2)' : 'none'};
            ">${jour}</div>
        `;
    });
    
    html += '</div><div class="row g-0">';
    
    monthDays.forEach(day => {
        const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
        const isToday = formatDateKey(day) === formatDateKey(new Date());
        const dayReservations = getReservationsForDate(day);
        
        html += `
            <div class="col" style="
                min-height: 100px;
                border: 1px solid rgba(0, 0, 0, 0.1);
                background-color: ${isToday ? 'rgba(25, 135, 84, 0.08)' : (isCurrentMonth ? 'white' : 'rgba(0, 0, 0, 0.02)')};
                padding: 6px;
                position: relative;
            ">
                <div style="
                    font-weight: ${isToday ? 'bold' : 'normal'};
                    font-size: 0.85rem;
                    color: ${isCurrentMonth ? (isToday ? '#198754' : '#2c3e50') : '#adb5bd'};
                    margin-bottom: 4px;
                ">
                    ${day.getDate()}
                    ${isToday ? '<div style="position: absolute; top: 2px; right: 4px; width: 8px; height: 8px; border-radius: 50%; background-color: #198754;"></div>' : ''}
                </div>
        `;
        
        if (dayReservations.length > 0) {
            html += '<div class="d-flex flex-column gap-1">';
            
            dayReservations.slice(0, 2).forEach(res => {
                html += `
                    <div style="
                        background-color: ${res.color}25;
                        border: 1px solid ${res.color};
                        border-radius: 4px;
                        padding: 2px 4px;
                        font-size: 0.6rem;
                        color: ${res.color};
                        font-weight: bold;
                        overflow: hidden;
                        text-overflow: ellipsis;
                        white-space: nowrap;
                        cursor: pointer;
                    " title="${res.debut}-${res.fin}: ${res.direction} - ${res.objet}">
                        ${res.debut} ${res.direction.split(' ')[1] || res.direction.split(' ')[0]}
                    </div>
                `;
            });
            
            if (dayReservations.length > 2) {
                html += `
                    <div style="font-size: 0.6rem; color: #6c757d; font-style: italic;">
                        +${dayReservations.length - 2} autre${dayReservations.length - 2 > 1 ? 's' : ''}
                    </div>
                `;
            }
            
            html += '</div>';
        }
        
        html += '</div>';
    });
    
    html += '</div></div></div>';
    
    calendarContainer.innerHTML = html;
}

// ===== RENDU DU CALENDRIER =====
function renderCalendar() {
    if (selectedPeriod === 'semaine') {
        renderWeekCalendar();
    } else {
        renderMonthCalendar();
    }
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('year').textContent = new Date().getFullYear();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    renderCalendar();
});