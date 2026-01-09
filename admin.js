// Sistema de administración
const ADMIN_PASSWORD = "vikingos2024"; // Cambiar por una contraseña segura
let isAdminMode = false;
let currentEditingDish = null;

// Inicializar sistema de administración
function initAdmin() {
    loadAdminState();
    loadDisabledSections();
    loadDisabledDishes();
    loadPriceChanges();
}

// Solicitar acceso de administrador
function requestAdminAccess() {
    if (!isAdminMode) {
        const password = prompt("Introduce la contraseña de administrador:");
        if (password === ADMIN_PASSWORD) {
            enableAdminMode();
        } else if (password !== null) {
            alert("Contraseña incorrecta");
        }
    } else {
        disableAdminMode();
    }
}

// Activar modo administrador
function enableAdminMode() {
    isAdminMode = true;
    document.body.classList.add('admin-mode');
    
    const adminBtn = document.querySelector('.admin-toggle-btn');
    adminBtn.innerHTML = '<i class="fas fa-lock-open"></i> Salir Admin';
    adminBtn.style.background = '#e74c3c';
    
    toggleAdminPanel();
    generateAdminControls();
    addAdminButtons();
    saveAdminState();
    
    alert("Modo administrador activado");
}

// Desactivar modo administrador
function disableAdminMode() {
    isAdminMode = false;
    document.body.classList.remove('admin-mode');
    
    const adminBtn = document.querySelector('.admin-toggle-btn');
    adminBtn.innerHTML = '<i class="fas fa-lock"></i> Admin';
    adminBtn.style.background = '';
    
    const adminPanel = document.getElementById('adminPanel');
    const adminOverlay = document.getElementById('adminOverlay');
    adminPanel.classList.remove('active');
    adminOverlay.classList.remove('active');
    
    removeAdminButtons();
    saveAdminState();
    
    alert("Modo administrador desactivado");
}

// Toggle panel de administración
function toggleAdminPanel() {
    const adminPanel = document.getElementById('adminPanel');
    const adminOverlay = document.getElementById('adminOverlay');
    
    adminPanel.classList.toggle('active');
    adminOverlay.classList.toggle('active');
}

// Generar controles de administración
function generateAdminControls() {
    generateSectionToggles();
    generateDishToggles();
    setupAdminSearch();
}

// Generar toggles de secciones
function generateSectionToggles() {
    const container = document.getElementById('sectionToggles');
    container.innerHTML = '';
    
    Object.keys(menuData).forEach(sectionId => {
        const section = menuData[sectionId];
        const isDisabled = isSectionDisabled(sectionId);
        
        const toggleItem = document.createElement('div');
        toggleItem.className = 'toggle-item';
        toggleItem.innerHTML = `
            <span><i class="fas ${section.icon}"></i> ${section.name}</span>
            <label class="toggle-switch">
                <input type="checkbox" ${!isDisabled ? 'checked' : ''} 
                       onchange="toggleSection('${sectionId}')">
                <span class="toggle-slider"></span>
            </label>
        `;
        container.appendChild(toggleItem);
    });
}

// Generar toggles de platos
function generateDishToggles() {
    const container = document.getElementById('dishToggles');
    container.innerHTML = '';
    
    Object.keys(menuData).forEach(sectionId => {
        const section = menuData[sectionId];
        
        section.items.forEach(item => {
            const isDisabled = isDishDisabled(item.id);
            
            const toggleItem = document.createElement('div');
            toggleItem.className = 'toggle-item';
            toggleItem.dataset.dishId = item.id;
            toggleItem.innerHTML = `
                <div style="flex: 1;">
                    <strong>${item.name}</strong>
                    <small style="display: block; color: var(--text-secondary);">
                        ${section.name} - ${item.price.toFixed(2)}€
                    </small>
                </div>
                <label class="toggle-switch">
                    <input type="checkbox" ${!isDisabled ? 'checked' : ''} 
                           onchange="toggleDish('${item.id}')">
                    <span class="toggle-slider"></span>
                </label>
            `;
            container.appendChild(toggleItem);
        });
    });
}

// Configurar búsqueda en panel de admin
function setupAdminSearch() {
    const searchInput = document.getElementById('adminSearch');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const toggleItems = document.querySelectorAll('#dishToggles .toggle-item');
        
        toggleItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    });
}

// Toggle sección
function toggleSection(sectionId) {
    const disabledSections = getDisabledSections();
    const index = disabledSections.indexOf(sectionId);
    
    if (index > -1) {
        disabledSections.splice(index, 1);
    } else {
        disabledSections.push(sectionId);
    }
    
    saveDisabledSections(disabledSections);
    renderMenu();
}

// Toggle plato individual
function toggleDish(dishId) {
    const disabledDishes = getDisabledDishes();
    const index = disabledDishes.indexOf(dishId);
    
    if (index > -1) {
        disabledDishes.splice(index, 1);
    } else {
        disabledDishes.push(dishId);
    }
    
    saveDisabledDishes(disabledDishes);
    renderMenu();
}

// Añadir botones de administrador a los platos
function addAdminButtons() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (!item.querySelector('.admin-controls')) {
            const dishId = item.dataset.dishId;
            const isDisabled = isDishDisabled(dishId);
            
            const controls = document.createElement('div');
            controls.className = 'admin-controls';
            controls.innerHTML = `
                <button class="admin-btn edit-price" onclick="openPriceModal('${dishId}')" 
                        title="Editar precio">
                    <i class="fas fa-euro-sign"></i>
                </button>
                <button class="admin-btn toggle-dish ${isDisabled ? 'enabled' : ''}" 
                        onclick="toggleDishFromCard('${dishId}')" 
                        title="${isDisabled ? 'Habilitar' : 'Deshabilitar'}">
                    <i class="fas ${isDisabled ? 'fa-eye' : 'fa-eye-slash'}"></i>
                </button>
            `;
            item.appendChild(controls);
        }
    });
}

// Remover botones de administrador
function removeAdminButtons() {
    const controls = document.querySelectorAll('.admin-controls');
    controls.forEach(control => control.remove());
}

// Toggle plato desde la tarjeta
function toggleDishFromCard(dishId) {
    toggleDish(dishId);
    generateDishToggles();
    if (isAdminMode) {
        addAdminButtons();
    }
}

// Abrir modal de edición de precio
function openPriceModal(dishId) {
    currentEditingDish = dishId;
    const dish = findDishById(dishId);
    
    if (dish) {
        document.getElementById('dishName').textContent = dish.name;
        document.getElementById('newPrice').value = dish.price.toFixed(2);
        document.getElementById('priceModal').classList.add('active');
    }
}

// Cerrar modal de precio
function closePriceModal() {
    document.getElementById('priceModal').classList.remove('active');
    currentEditingDish = null;
}

// Guardar nuevo precio
function savePrice() {
    const newPrice = parseFloat(document.getElementById('newPrice').value);
    
    if (isNaN(newPrice) || newPrice < 0) {
        alert("Por favor, introduce un precio válido");
        return;
    }
    
    if (currentEditingDish) {
        const priceChanges = getPriceChanges();
        priceChanges[currentEditingDish] = newPrice;
        savePriceChanges(priceChanges);
        
        // Actualizar el precio en menuData
        const dish = findDishById(currentEditingDish);
        if (dish) {
            dish.price = newPrice;
        }
        
        renderMenu();
        if (isAdminMode) {
            generateDishToggles();
            addAdminButtons();
        }
        
        closePriceModal();
        alert("Precio actualizado correctamente");
    }
}

// Buscar plato por ID
function findDishById(dishId) {
    for (const sectionId in menuData) {
        const section = menuData[sectionId];
        const dish = section.items.find(item => item.id === dishId);
        if (dish) return dish;
    }
    return null;
}

// ========== LocalStorage Functions ==========

function saveAdminState() {
    const state = {
        isAdmin: isAdminMode,
        timestamp: Date.now()
    };
    localStorage.setItem('vikingos_admin_state', JSON.stringify(state));
}

function loadAdminState() {
    const saved = localStorage.getItem('vikingos_admin_state');
    if (saved) {
        const state = JSON.parse(saved);
        // No auto-activar admin mode por seguridad
        // Solo cargar si fue hace menos de 1 hora
        if (Date.now() - state.timestamp < 3600000 && state.isAdmin) {
            // Usuario debe volver a autenticarse
        }
    }
}

function getDisabledSections() {
    const saved = localStorage.getItem('vikingos_disabled_sections');
    return saved ? JSON.parse(saved) : [];
}

function saveDisabledSections(sections) {
    localStorage.setItem('vikingos_disabled_sections', JSON.stringify(sections));
}

function loadDisabledSections() {
    // Solo para verificar que existen
    getDisabledSections();
}

function isSectionDisabled(sectionId) {
    return getDisabledSections().includes(sectionId);
}

function getDisabledDishes() {
    const saved = localStorage.getItem('vikingos_disabled_dishes');
    return saved ? JSON.parse(saved) : [];
}

function saveDisabledDishes(dishes) {
    localStorage.setItem('vikingos_disabled_dishes', JSON.stringify(dishes));
}

function loadDisabledDishes() {
    // Solo para verificar que existen
    getDisabledDishes();
}

function isDishDisabled(dishId) {
    return getDisabledDishes().includes(dishId);
}

function getPriceChanges() {
    const saved = localStorage.getItem('vikingos_price_changes');
    return saved ? JSON.parse(saved) : {};
}

function savePriceChanges(changes) {
    localStorage.setItem('vikingos_price_changes', JSON.stringify(changes));
}

function loadPriceChanges() {
    const changes = getPriceChanges();
    
    // Aplicar cambios de precio a menuData
    Object.keys(changes).forEach(dishId => {
        const dish = findDishById(dishId);
        if (dish) {
            dish.price = changes[dishId];
        }
    });
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', initAdmin);