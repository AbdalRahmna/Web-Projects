// Client Data Management

// State
let clients = [];
const itemsPerPage = 12;
let currentPage = 1;
let filteredClients = [];

// Toast Notification Utility
function showToast(message, type = 'success') {
    // Check if container exists
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        container.style.cssText = 'position: fixed; bottom: 20px; left: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 300px;
        animation: slideInLeft 0.3s ease forwards;
    `;

    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Generate Dummy Data (100,000 Clients)
function generateClients() {
    const firstNames = ['محمد', 'أحمد', 'عبدالله', 'سعد', 'خالد', 'فهد', 'سلمان', 'عمر', 'يوسف', 'إبراهيم', 'علي', 'حسن'];
    const lastNames = ['القحطاني', 'العتيبي', 'الشمري', 'الدوسري', 'الزهراني', 'المالكي', 'الشهري', 'الغامدي', 'السبيعي', 'المطيري'];
    const cities = ['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'الخبر', 'أبها', 'تبوك'];
    const projectTypes = ['فيلا سكنية', 'مبنى تجاري', 'مجمع سكني', 'ترميم قصر', 'تطوير واجهة', 'تصميم داخلي'];
    const statuses = ['active', 'pending', 'completed'];

    // Load from LocalStorage
    const savedClients = JSON.parse(localStorage.getItem('kawaser_clients') || '[]');
    clients = [...savedClients];

    // Add dummy data up to 100,000
    const startId = savedClients.length > 0 ? Math.max(...savedClients.map(c => c.id)) + 1 : 1;

    for (let i = startId; i <= 100000; i++) {
        const fName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        clients.push({
            id: i,
            name: `${fName} ${lName}`,
            phone: `05${Math.floor(Math.random() * 90000000 + 10000000)}`,
            email: `client${i}@example.com`,
            city: cities[Math.floor(Math.random() * cities.length)],
            project: {
                title: `${projectTypes[Math.floor(Math.random() * projectTypes.length)]} - ${fName}`,
                type: projectTypes[Math.floor(Math.random() * projectTypes.length)],
                budget: Math.floor(Math.random() * 5000000 + 500000),
                status: status,
                progress: Math.floor(Math.random() * 100)
            },
            avatar: `https://randomuser.me/api/portraits/men/${i % 100}.jpg`
        });
    }
    filteredClients = [...clients];
    updateStats();
}

function saveToLocalStorage() {
    // Only save the non-dummy clients (those added manually or via contact form)
    // For this demo, we'll assume clients with ID < 1000000 are dummy, 
    // but wait, generateClients uses 1 to 100,000.
    // Let's just save the first few if they were added manually.
    // Actually, a better way is to flag them.
    const manualClients = clients.filter(c => c.manual === true);
    localStorage.setItem('kawaser_clients', JSON.stringify(manualClients));
}

// Render Clients
function renderClients() {
    const grid = document.getElementById('clientsGrid');
    grid.innerHTML = '';

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = filteredClients.slice(start, end);

    paginatedItems.forEach(client => {
        const statusClass = `status-${client.project.status}`;
        const statusText = client.project.status === 'active' ? 'جاري التنفيذ' :
            client.project.status === 'pending' ? 'قيد الدراسة' : 'مكتمل';

        const card = document.createElement('div');
        card.className = 'client-card';
        card.innerHTML = `
            <span class="status-badge ${statusClass}">${statusText}</span>
            <div class="client-header">
                <img src="${client.avatar}" alt="${client.name}" class="client-avatar">
                <div class="client-info">
                    <h3>${client.name}</h3>
                    <span class="id-badge">#${String(client.id).padStart(4, '0')}</span>
                    <div style="font-size: 0.85rem; color: #64748b; margin-top: 5px;">
                        <i class="fas fa-map-marker-alt"></i> ${client.city}
                    </div>
                </div>
            </div>
            
            <div class="client-stats">
                <div class="stat-box">
                    <span>الميزانية</span>
                    <strong>${(client.project.budget / 1000000).toFixed(1)}M</strong>
                </div>
                <div class="stat-box">
                    <span>الإنجاز</span>
                    <strong>${client.project.progress}%</strong>
                </div>
            </div>

            <div class="project-preview">
                <h4>المشروع الحالي:</h4>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span class="project-tag">${client.project.type}</span>
                    <span style="font-size: 0.8rem; color: #94a3b8;">${client.project.title}</span>
                </div>
            </div>

            <div class="client-actions">
                <button class="action-btn btn-view" onclick="viewClient(${client.id})">
                    <i class="fas fa-eye"></i> تفاصيل
                </button>
                <button class="action-btn btn-edit" onclick="editClient(${client.id})">
                    <i class="fas fa-edit"></i> تعديل
                </button>
                <button class="action-btn btn-delete" onclick="deleteClient(${client.id})">
                    <i class="fas fa-trash"></i> حذف
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    renderPagination();
}

// Pagination Logic (Slider)
function renderPagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    const pageCount = Math.ceil(filteredClients.length / itemsPerPage);

    if (pageCount <= 1) return;

    const container = document.createElement('div');
    container.style.cssText = 'width: 100%; max-width: 600px; display: flex; flex-direction: column; align-items: center; gap: 10px;';

    // Info Text
    const info = document.createElement('div');
    info.style.color = '#64748b';
    info.innerHTML = `صفحة <span style="font-weight: bold; color: var(--primary-color);">${currentPage}</span> من ${pageCount}`;

    // Slider
    const slider = document.createElement('input');
    slider.type = 'range';
    slider.min = 1;
    slider.max = pageCount;
    slider.value = currentPage;
    slider.style.cssText = `
        width: 100%;
        height: 8px;
        border-radius: 5px;
        background: #e2e8f0;
        outline: none;
        -webkit-appearance: none;
        cursor: pointer;
    `;

    // Slider Thumb Style (injected via style tag for pseudo-elements)
    if (!document.getElementById('slider-style')) {
        const style = document.createElement('style');
        style.id = 'slider-style';
        style.innerHTML = `
            input[type=range]::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: var(--primary-color);
                cursor: pointer;
                transition: transform 0.2s;
            }
            input[type=range]::-webkit-slider-thumb:hover {
                transform: scale(1.2);
            }
        `;
        document.head.appendChild(style);
    }

    slider.oninput = function () {
        info.innerHTML = `صفحة <span style="font-weight: bold; color: var(--primary-color);">${this.value}</span> من ${pageCount}`;
    };

    slider.onchange = function () {
        currentPage = parseInt(this.value);
        renderClients();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    container.appendChild(info);
    container.appendChild(slider);
    pagination.appendChild(container);
}

// Filter State
let activeFilters = {
    search: '',
    city: '',
    type: '',
    status: ''
};

// Filter Menu Logic
function toggleFilterMenu() {
    const menu = document.getElementById('filterMenu');
    menu.classList.toggle('show');
}

function resetFilters() {
    document.getElementById('filterCity').value = '';
    document.getElementById('filterType').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('clientSearch').value = '';

    activeFilters = {
        search: '',
        city: '',
        type: '',
        status: ''
    };

    applyFilters();
    toggleFilterMenu();
}

// Close filter menu when clicking outside
window.addEventListener('click', function (e) {
    const menu = document.getElementById('filterMenu');
    const btn = document.getElementById('filterBtn');
    if (menu && menu.classList.contains('show') && !menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove('show');
    }
});

// Advanced Search & Filter Logic
function applyFilters() {
    // Get values
    const searchInput = document.getElementById('clientSearch');
    activeFilters.search = searchInput ? searchInput.value.toLowerCase() : '';

    const filterCity = document.getElementById('filterCity');
    activeFilters.city = filterCity ? filterCity.value : '';

    const filterType = document.getElementById('filterType');
    activeFilters.type = filterType ? filterType.value : '';

    const filterStatus = document.getElementById('filterStatus');
    activeFilters.status = filterStatus ? filterStatus.value : '';

    filteredClients = clients.filter(client => {
        // Search Term
        const matchesSearch = client.name.toLowerCase().includes(activeFilters.search) ||
            client.phone.includes(activeFilters.search) ||
            client.project.title.toLowerCase().includes(activeFilters.search);

        // City
        const matchesCity = !activeFilters.city || client.city === activeFilters.city;

        // Project Type
        const matchesType = !activeFilters.type || client.project.type === activeFilters.type;

        // Project Status
        const matchesStatus = !activeFilters.status || client.project.status === activeFilters.status;

        return matchesSearch && matchesCity && matchesType && matchesStatus;
    });

    currentPage = 1;
    renderClients();
    updateStats();
}

// Legacy support if needed, or redirect
function filterClients(query) {
    applyFilters();
}

// Stats
function updateStats() {
    document.getElementById('totalClientsCount').textContent = filteredClients.length;
}

// Modal Logic
function openAddClientModal() {
    document.getElementById('modalTitle').textContent = 'إضافة عميل جديد';
    document.getElementById('clientForm').reset();
    document.getElementById('clientId').value = '';
    document.getElementById('clientModal').style.display = 'flex';
}

function closeClientModal() {
    document.getElementById('clientModal').style.display = 'none';
}

function editClient(id) {
    const client = clients.find(c => c.id === id);
    if (!client) return;

    document.getElementById('modalTitle').textContent = 'تعديل بيانات العميل';
    document.getElementById('clientId').value = client.id;
    document.getElementById('clientName').value = client.name;
    document.getElementById('clientPhone').value = client.phone;
    document.getElementById('clientEmail').value = client.email;
    document.getElementById('clientCity').value = client.city;
    document.getElementById('clientAvatar').value = client.avatar;
    document.getElementById('projectTitle').value = client.project.title;
    document.getElementById('projectBudget').value = client.project.budget;
    document.getElementById('projectStatus').value = client.project.status;

    document.getElementById('clientModal').style.display = 'flex';

    // Track in Linked List
    if (typeof trackView === 'function') {
        trackView(client.id, client.name, client.avatar, 'client');
    }
}

function deleteClient(id) {
    if (confirm('هل أنت متأكد من حذف هذا العميل؟ لا يمكن التراجع عن هذا الإجراء.')) {
        clients = clients.filter(c => c.id !== id);
        filteredClients = filteredClients.filter(c => c.id !== id);
        saveToLocalStorage();
        renderClients();
        updateStats();
        // Assuming showToast is available from script.js
        if (typeof showToast === 'function') showToast('تم حذف العميل بنجاح', 'success');
    }
}

function handleClientSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('clientId').value;
    const formData = {
        name: document.getElementById('clientName').value,
        phone: document.getElementById('clientPhone').value,
        email: document.getElementById('clientEmail').value,
        city: document.getElementById('clientCity').value,
        project: {
            title: document.getElementById('projectTitle').value,
            type: document.getElementById('projectType').value, // Simplified for now
            budget: document.getElementById('projectBudget').value,
            status: document.getElementById('projectStatus').value,
            progress: Math.floor(Math.random() * 100) // Keep random or add field
        },
        avatar: document.getElementById('clientAvatar').value || `https://ui-avatars.com/api/?name=${document.getElementById('clientName').value}&background=random&color=fff`
    };

    if (id) {
        // Edit
        const index = clients.findIndex(c => c.id == id);
        if (index > -1) {
            clients[index] = { ...clients[index], ...formData, id: parseInt(id), manual: true };
            if (typeof showToast === 'function') showToast('تم تحديث بيانات العميل', 'success');
        }
    } else {
        // Add
        const newId = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
        clients.unshift({ ...formData, id: newId, manual: true });
        if (typeof showToast === 'function') showToast('تم إضافة العميل بنجاح', 'success');
    }

    saveToLocalStorage();

    // Refresh
    filteredClients = [...clients]; // Reset filter or re-apply? Let's reset for simplicity or re-filter if needed
    // Ideally re-apply current filter, but resetting is safer to show new item
    currentPage = 1;
    renderClients();
    updateStats();
    closeClientModal();
}

function viewClient(id) {
    editClient(id); // Reuse edit modal for now, or create a separate view
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    generateClients();
    renderClients();
});

// Close modal on outside click
window.onclick = function (event) {
    const modal = document.getElementById('clientModal');
    if (event.target == modal) {
        closeClientModal();
    }
}
