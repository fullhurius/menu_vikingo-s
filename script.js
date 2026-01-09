// Variables globales
let currentView = 'grid';
let currentTheme = 'light';

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    loadTheme();
    renderNavigation();
    renderMenu();
    setupEventListeners();
    setupScrollEffects();
}

// Renderizar navegación
function renderNavigation() {
    const navMenu = document.getElementById('navMenu');
    navMenu.innerHTML = '';
    
    Object.keys(menuData).forEach(sectionId => {
        const section = menuData[sectionId];
        const isDisabled = isSectionDisabled(sectionId);
        
        // Mostrar sección en navegación solo si está habilitada o en modo admin
        if (!isDisabled || isAdminMode) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${sectionId}`;
            a.innerHTML = `<i class="fas ${section.icon}"></i> ${section.name}`;
            
            if (isDisabled && isAdminMode) {
                a.style.opacity = '0.5';
                a.style.textDecoration = 'line-through';
            }
            
            li.appendChild(a);
            navMenu.appendChild(li);
        }
    });
    
    setupSmoothScroll();
    setupActiveNavigation();
}

// Renderizar menú
function renderMenu() {
    const menuContent = document.getElementById('menuContent');
    menuContent.innerHTML = '';
    
    Object.keys(menuData).forEach(sectionId => {
        const section = menuData[sectionId];
        const isDisabled = isSectionDisabled(sectionId);
        
        // Mostrar sección solo si está habilitada o en modo admin
        if (!isDisabled || isAdminMode) {
            const sectionElement = createMenuSection(sectionId, section, isDisabled);
            menuContent.appendChild(sectionElement);
        }
    });
    
    applyCurrentView();
    if (isAdminMode) {
        addAdminButtons();
    }
}

// Crear sección del menú
function createMenuSection(sectionId, section, isDisabled) {
    const sectionDiv = document.createElement('section');
    sectionDiv.id = sectionId;
    sectionDiv.className = `menu-section ${isDisabled ? 'disabled-section' : ''}`;
    
    const header = document.createElement('h2');
    header.innerHTML = `<i class="fas ${section.icon}"></i> ${section.name}`;
    sectionDiv.appendChild(header);
    
    const grid = document.createElement('div');
    grid.className = `menu-grid ${currentView}-view`;
    
    section.items.forEach(item => {
        const isDishDisabledFlag = isDishDisabled(item.id);
        
        // Mostrar plato solo si está habilitado o en modo admin
        if (!isDishDisabledFlag || isAdminMode) {
            const itemElement = createMenuItem(item, isDishDisabledFlag);
            grid.appendChild(itemElement);
        }
    });
    
    sectionDiv.appendChild(grid);
    
    // Añadir nota si existe
    if (section.note) {
        const note = document.createElement('p');
        note.className = 'section-note';
        note.textContent = section.note;
        note.style.marginTop = '1rem';
        note.style.fontStyle = 'italic';
        note.style.color = 'var(--text-secondary)';
        sectionDiv.appendChild(note);
    }
    
    return sectionDiv;
}

// Crear item del menú
function createMenuItem(item, isDisabled) {
    const itemDiv = document.createElement('div');
    itemDiv.className = `menu-item ${isDisabled ? 'disabled' : ''}`;
    itemDiv.dataset.dishId = item.id;
    itemDiv.onclick = () => openItemModal(item);
    
    // Imagen
    const img = document.createElement('img');
    img.src = item.image || 'https://via.placeholder.com/400x300?text=VIKINGOS';
    img.alt = item.name;
    img.onerror = function() {
        this.src = 'https://via.placeholder.com/400x300?text=VIKINGOS';
    };
    itemDiv.appendChild(img);
    
    // Contenido
    const content = document.createElement('div');
    content.className = 'menu-item-content';
    
    const title = document.createElement('h3');
    title.textContent = item.name;
    content.appendChild(title);
    
    const description = document.createElement('p');
    description.className = 'description';
    description.textContent = item.description;
    content.appendChild(description);
    
    const price = document.createElement('p');
    price.className = 'price';
    price.innerHTML = `<i class="fas fa-euro-sign"></i> ${item.price.toFixed(2)}`;
    content.appendChild(price);
    
    itemDiv.appendChild(content);
    
    return itemDiv;
}

// Abrir modal de item
function openItemModal(item) {
    if (isAdminMode) return; // No abrir modal en modo admin
    
    const modal = document.getElementById('itemModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPrice = document.getElementById('modalPrice');
    
    modalImage.src = item.image || 'https://via.placeholder.com/400x300?text=VIKINGOS';
    modalImage.onerror = function() {
        this.src = 'https://via.placeholder.com/400x300?text=VIKINGOS';
    };
    modalTitle.textContent = item.name;
    modalDescription.textContent = item.description;
    modalPrice.innerHTML = `<i class="fas fa-euro-sign"></i> ${item.price.toFixed(2)}`;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Cerrar modal de item
function closeItemModal() {
    const modal = document.getElementById('itemModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Configurar event listeners
function setupEventListeners() {
    // View buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.dataset.view;
            applyCurrentView();
        });
    });
    
    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
    
    // Cerrar modales con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeItemModal();
            closePriceModal();
            if (document.getElementById('adminPanel').classList.contains('active')) {
                toggleAdminPanel();
            }
        }
    });
    
    // Cerrar modal al hacer clic fuera
    document.getElementById('itemModal').addEventListener('click', (e) => {
        if (e.target.id === 'itemModal') {
            closeItemModal();
        }
    });
}

// Aplicar vista actual
function applyCurrentView() {
    document.querySelectorAll('.menu-grid').forEach(grid => {
        grid.className = `menu-grid ${currentView}-view`;
    });
}

// Manejar búsqueda
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.menu-section');
    
    menuItems.forEach(item => {
        const title = item.querySelector('h3').textContent.toLowerCase();
        const description = item.querySelector('.description').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
    
    // Ocultar secciones vacías
    sections.forEach(section => {
        const visibleItems = section.querySelectorAll('.menu-item[style=""]');
        const allHidden = section.querySelectorAll('.menu-item[style*="none"]');
        
        if (visibleItems.length === 0 && allHidden.length > 0) {
            section.style.display = 'none';
        } else {
            section.style.display = '';
        }
    });
}

// Tema oscuro/claro
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.querySelector('.theme-toggle i').classList.remove('fa-moon');
        document.querySelector('.theme-toggle i').classList.add('fa-sun');
    } else {
        document.body.classList.remove('dark-theme');
        document.querySelector('.theme-toggle i').classList.remove('fa-sun');
        document.querySelector('.theme-toggle i').classList.add('fa-moon');
    }
    
    saveTheme();
}

function saveTheme() {
    localStorage.setItem('vikingos_theme', currentTheme);
}

function loadTheme() {
    const saved = localStorage.getItem('vikingos_theme');
    if (saved) {
        currentTheme = saved;
        if (currentTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.querySelector('.theme-toggle i').classList.remove('fa-moon');
            document.querySelector('.theme-toggle i').classList.add('fa-sun');
        }
    }
}

// Scroll suave
function setupSmoothScroll() {
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 100;
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navegación activa
function setupActiveNavigation() {
    const sections = document.querySelectorAll('.menu-section');
    const navLinks = document.querySelectorAll('nav a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Efectos de scroll
function setupScrollEffects() {
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

// Volver arriba
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Animación de entrada
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.menu-item').forEach(item => {
        observer.observe(item);
    });
}

// Ejecutar animaciones
setTimeout(animateOnScroll, 100);