// Configuration de base
const baseUrl = window.location.origin;

// Fonctionnalités de navigation
document.addEventListener('DOMContentLoaded', function() {
    
    // Gestion du menu mobile
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // Créer ou supprimer l'overlay
            let overlay = document.querySelector('.nav-overlay');
            if (navLinks.classList.contains('active')) {
                if (!overlay) {
                    overlay = document.createElement('div');
                    overlay.className = 'nav-overlay';
                    document.body.appendChild(overlay);
                }
                overlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Empêcher le scroll
            } else {
                if (overlay) {
                    overlay.classList.remove('active');
                    setTimeout(() => {
                        if (overlay && !overlay.classList.contains('active')) {
                            document.body.removeChild(overlay);
                        }
                    }, 300);
                }
                document.body.style.overflow = '';
            }
        });
        
        // Fermer le menu en cliquant sur un lien
        navLinks.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                const overlay = document.querySelector('.nav-overlay');
                if (overlay) {
                    overlay.classList.remove('active');
                    setTimeout(() => {
                        if (overlay && !overlay.classList.contains('active')) {
                            document.body.removeChild(overlay);
                        }
                    }, 300);
                }
                document.body.style.overflow = '';
            }
        });
        
        // Fermer le menu en cliquant sur l'overlay
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('nav-overlay')) {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                e.target.classList.remove('active');
                setTimeout(() => {
                    if (e.target && !e.target.classList.contains('active')) {
                        document.body.removeChild(e.target);
                    }
                }, 300);
                document.body.style.overflow = '';
            }
        });
    }
    
    // Gestion du formulaire de réservation
    const bookingForm = document.querySelector('.booking-form');
    const checkAvailabilityBtn = document.querySelector('.check-availability-btn');
    
    if (checkAvailabilityBtn) {
        checkAvailabilityBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleBookingSubmission();
        });
    }
    
    // Gestion des flèches de navigation des chambres
    const navArrows = document.querySelectorAll('.nav-arrow');
    let currentRoomIndex = 0;
    const rooms = document.querySelectorAll('.room-card');
    
    navArrows.forEach(arrow => {
        arrow.addEventListener('click', function() {
            if (this.querySelector('.fa-chevron-left')) {
                currentRoomIndex = Math.max(0, currentRoomIndex - 1);
            } else {
                currentRoomIndex = Math.min(rooms.length - 4, currentRoomIndex + 1);
            }
            updateRoomDisplay();
        });
    });
    
    function updateRoomDisplay() {
        rooms.forEach((room, index) => {
            if (index >= currentRoomIndex && index < currentRoomIndex + 4) {
                room.style.display = 'block';
            } else {
                room.style.display = 'none';
            }
        });
    }
    
    // Gestion des boutons "En savoir plus"
    const knowMoreBtns = document.querySelectorAll('.know-more-btn');
    knowMoreBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Redirection vers la page "À Propos" ou scroll vers une section
            window.location.href = `${baseUrl}/pages/about-us.html`;
        });
    });
    
    // Gestion des boutons "Détails" des chambres
    const detailsBtns = document.querySelectorAll('.details-btn');
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const roomCard = this.closest('.room-card');
            const roomTitle = roomCard.querySelector('h5').textContent;
            // Redirection vers la page des chambres avec filtre
            window.location.href = `${baseUrl}/pages/rooms.html?room=${encodeURIComponent(roomTitle)}`;
        });
    });
    
    // Gestion du bouton "Réserver maintenant"
    const bookNowBtn = document.querySelector('.book-now-btn');
    if (bookNowBtn) {
        bookNowBtn.addEventListener('click', function() {
            // Scroll vers le formulaire de réservation
            const bookingSection = document.querySelector('.booking-form-section');
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Gestion de la recherche
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            showSearchModal();
        });
    }
    
    // Gestion du sélecteur de langue
    const languageSelector = document.querySelector('.language-selector');
    if (languageSelector) {
        languageSelector.addEventListener('click', function() {
            toggleLanguageDropdown();
        });
    }
    
    // Animation au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animation spéciale pour les cartes de chambres
                if (entry.target.classList.contains('room-card')) {
                    const cards = document.querySelectorAll('.room-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `roomCardFadeIn 0.8s ease-out ${index * 0.1}s both`;
                        }, index * 100);
                    });
                }
                
                // Animation pour les éléments de service
                if (entry.target.classList.contains('feature-item')) {
                    const features = document.querySelectorAll('.feature-item');
                    features.forEach((feature, index) => {
                        setTimeout(() => {
                            feature.style.animation = `featureItemSlideIn 1s ease-out ${index * 0.2}s both`;
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animateElements = document.querySelectorAll('.room-card, .feature-item, .welcome-text, .service-card, .page-card');
    animateElements.forEach(el => observer.observe(el));
    
    // Animation des boutons au survol
    const buttons = document.querySelectorAll('.know-more-btn, .details-btn, .add-to-cart, .book-now-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 10px 25px rgba(212, 175, 55, 0.3)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Animation des cartes au survol
    const cards = document.querySelectorAll('.room-card, .service-card, .page-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotateY(5deg)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateY(0deg)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // Animation de parallaxe pour les sections
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
            
            const contentRate = scrolled * -0.2;
            heroContent.style.transform = `translateY(${contentRate}px)`;
        }
    });
    
    // Gestion des dates dans le formulaire
    setupDateInputs();
    
    // Gestion du formulaire de réservation amélioré
    setupBookingForm();
    
    // Gestion du smooth scroll pour les liens d'ancrage
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Fonction pour gérer la soumission du formulaire de réservation
function handleBookingSubmission() {
    const arrivalDate = document.getElementById('arrival-date').value;
    const departureDate = document.getElementById('departure-date').value;
    const adults = document.getElementById('adults').value;
    const children = document.getElementById('children').value;
    
    if (!arrivalDate || !departureDate) {
        showNotification('Veuillez sélectionner les dates d\'arrivée et de départ.', 'error');
        return;
    }
    
    if (new Date(arrivalDate) >= new Date(departureDate)) {
        showNotification('La date de départ doit être postérieure à la date d\'arrivée.', 'error');
        return;
    }
    
    // Simulation de vérification de disponibilité
    showLoadingSpinner();
    
    setTimeout(() => {
        hideLoadingSpinner();
        showNotification('Vérification de disponibilité en cours...', 'success');
        
        // Redirection vers la page de réservation
        setTimeout(() => {
            const params = new URLSearchParams({
                arrival: arrivalDate,
                departure: departureDate,
                adults: adults,
                children: children
            });
            window.location.href = `${baseUrl}/pages/rooms.html?${params.toString()}`;
        }, 1500);
    }, 2000);
}

// Fonction pour configurer les champs de date
function setupDateInputs() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const arrivalInput = document.getElementById('arrival-date');
    const departureInput = document.getElementById('departure-date');
    
    if (arrivalInput) {
        arrivalInput.min = today.toISOString().split('T')[0];
        arrivalInput.addEventListener('change', function() {
            if (this.value) {
                const selectedDate = new Date(this.value);
                const nextDay = new Date(selectedDate);
                nextDay.setDate(nextDay.getDate() + 1);
                departureInput.min = nextDay.toISOString().split('T')[0];
                
                // Si la date de départ est antérieure à la nouvelle date minimale
                if (departureInput.value && new Date(departureInput.value) <= selectedDate) {
                    departureInput.value = nextDay.toISOString().split('T')[0];
                }
            }
        });
    }
}

// Fonction pour afficher une modal de recherche
function showSearchModal() {
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `
        <div class="search-modal-content">
            <div class="search-modal-header">
                <h3>Rechercher</h3>
                <button class="close-search">&times;</button>
            </div>
            <div class="search-modal-body">
                <input type="text" placeholder="Rechercher des chambres, services..." class="search-input">
                <button class="search-submit">Rechercher</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Gestion de la fermeture
    modal.querySelector('.close-search').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Focus sur l'input
    setTimeout(() => {
        modal.querySelector('.search-input').focus();
    }, 100);
}

// Fonction pour gérer le dropdown de langue
function toggleLanguageDropdown() {
    const dropdown = document.querySelector('.language-dropdown');
    if (dropdown) {
        dropdown.remove();
    } else {
        const selector = document.querySelector('.language-selector');
        const dropdown = document.createElement('div');
        dropdown.className = 'language-dropdown';
        dropdown.innerHTML = `
            <a href="#" data-lang="fr">Français</a>
            <a href="#" data-lang="en">English</a>
            <a href="#" data-lang="es">Español</a>
        `;
        
        selector.appendChild(dropdown);
        
        // Gestion des clics sur les langues
        dropdown.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = e.target.dataset.lang;
            if (lang) {
                changeLanguage(lang);
                dropdown.remove();
            }
        });
        
        // Fermeture en cliquant ailleurs
        setTimeout(() => {
            document.addEventListener('click', function closeDropdown(e) {
                if (!selector.contains(e.target)) {
                    dropdown.remove();
                    document.removeEventListener('click', closeDropdown);
                }
            });
        }, 100);
    }
}

// Fonction pour changer de langue
function changeLanguage(lang) {
    // Ici vous pourriez implémenter la logique de changement de langue
    console.log('Changement de langue vers:', lang);
    showNotification('Langue changée avec succès', 'success');
}

// Fonction pour afficher une notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Suppression après 3 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Fonction pour afficher un spinner de chargement
function showLoadingSpinner() {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(spinner);
}

// Fonction pour masquer le spinner de chargement
function hideLoadingSpinner() {
    const spinner = document.querySelector('.loading-spinner');
    if (spinner) {
        document.body.removeChild(spinner);
    }
}

// Styles CSS dynamiques pour les modals et notifications
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .search-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    
    .search-modal-content {
        background: white;
        padding: 30px;
        border-radius: 8px;
        width: 90%;
        max-width: 500px;
    }
    
    .search-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }
    
    .close-search {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #666;
    }
    
    .search-input {
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 4px;
        margin-bottom: 15px;
    }
    
    .search-submit {
        background: #d4af37;
        color: white;
        border: none;
        padding: 12px 25px;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .language-dropdown {
        position: absolute;
        top: 100%;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        z-index: 100;
    }
    
    .language-dropdown a {
        display: block;
        padding: 10px 15px;
        color: #333;
        text-decoration: none;
        transition: background 0.3s ease;
    }
    
    .language-dropdown a:hover {
        background: #f8f8f8;
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 4px;
        color: white;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        z-index: 1000;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        background: #4CAF50;
    }
    
    .notification-error {
        background: #f44336;
    }
    
    .notification-info {
        background: #2196F3;
    }
    
    .loading-spinner {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    
    .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid #f3f3f3;
        border-top: 4px solid #d4af37;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(dynamicStyles);
