// Employee Data Management

// State
let employees = [];
const itemsPerPage = 20;
let currentPage = 1;
let filteredEmployees = [];

// Local Storage Keys
const EMPLOYEES_STORAGE_KEY = 'employeesData';

// Load Employees from Local Storage or generate dummy data
function loadEmployees() {
    const stored = localStorage.getItem(EMPLOYEES_STORAGE_KEY);
    if (stored) {
        try {
            employees = JSON.parse(stored);
            // If stored data is empty or invalid, regenerate
            if (!Array.isArray(employees) || employees.length === 0) {
                generateEmployees();
                saveEmployees();
            }
        } catch (e) {
            console.error("Error parsing employees data", e);
            generateEmployees();
            saveEmployees();
        }
    } else {
        generateEmployees();
        saveEmployees();
    }

    // Ensure filteredEmployees is always set after loading/generating
    filteredEmployees = [...employees];
    updateStats();
}

function saveEmployees() {
    localStorage.setItem(EMPLOYEES_STORAGE_KEY, JSON.stringify(employees));
}

// Toast Notification Utility (Reused from clients.js logic)
function showToast(message, type = 'success') {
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

// Reset Database to Standard 1000
function resetDatabase() {
    if (confirm('هل أنت متأكد من إعادة تعيين قاعدة البيانات؟ سيتم حذف جميع التغييرات واستعادة 1000 موظف افتراضي.')) {
        localStorage.removeItem(EMPLOYEES_STORAGE_KEY);
        location.reload();
    }
}

// Generate Dummy Data (1000 Employees)
function generateEmployees() {
    const maleFirstNames = ['محمد', 'أحمد', 'عبدالله', 'سعد', 'خالد', 'فهد', 'سلمان', 'عمر', 'يوسف', 'إبراهيم', 'علي', 'حسن', 'ماجد', 'تركي', 'بدر'];
    const femaleFirstNames = ['سارة', 'نورة', 'ريم', 'مها', 'أمل', 'حنان', 'ليلى', 'فاطمة', 'منى', 'هند', 'جواهر', 'لطيفة', 'عبير'];
    const lastNames = ['القحطاني', 'العتيبي', 'الشمري', 'الدوسري', 'الزهراني', 'المالكي', 'الشهري', 'الغامدي', 'السبيعي', 'المطيري', 'الحربي', 'العنزي'];

    const departments = ['الإدارة الهندسية', 'الموارد البشرية', 'المحاسبة والمالية', 'تقنية المعلومات', 'المبيعات والتسويق', 'إدارة المشاريع', 'القانونية'];
    const roles = {
        'الإدارة الهندسية': ['مهندس معماري', 'مهندس مدني', 'رسام هندسي', 'مشرف موقع'],
        'الموارد البشرية': ['مدير HR', 'أخصائي توظيف', 'مسؤول رواتب'],
        'المحاسبة والمالية': ['محاسب عام', 'مدير مالي', 'أمين صندوق'],
        'تقنية المعلومات': ['مطور ويب', 'دعم فني', 'مدير شبكات'],
        'المبيعات والتسويق': ['مندوب مبيعات', 'مسوق رقمي', 'مدير حسابات'],
        'إدارة المشاريع': ['مدير مشروع', 'منسق مشاريع'],
        'القانونية': ['مستشار قانوني', 'محامي']
    };

    const targetCount = 1000;
    const maleTarget = Math.floor(targetCount * 0.7); // 70%
    const femaleTarget = targetCount - maleTarget; // 30%

    let maleCount = 0;
    let femaleCount = 0;

    for (let i = 1; i <= targetCount; i++) {
        // Determine gender based on targets
        let gender = 'male';
        if (femaleCount < femaleTarget && (maleCount >= maleTarget || Math.random() > 0.7)) {
            gender = 'female';
            femaleCount++;
        } else {
            maleCount++;
        }

        const fName = gender === 'male'
            ? maleFirstNames[Math.floor(Math.random() * maleFirstNames.length)]
            : femaleFirstNames[Math.floor(Math.random() * femaleFirstNames.length)];

        const lName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const dept = departments[Math.floor(Math.random() * departments.length)];
        const role = roles[dept][Math.floor(Math.random() * roles[dept].length)];

        // Generate realistic dates
        const joinYear = 2015 + Math.floor(Math.random() * 9);
        const joinMonth = 1 + Math.floor(Math.random() * 12);
        const joinDay = 1 + Math.floor(Math.random() * 28);

        // Enhanced Photo Logic - Using a more reliable source for high-quality portraits
        // We'll use a deterministic random seed based on ID to ensure consistent images for the same ID
        const photoId = 1000 + i;
        const avatarUrl = `https://i.pravatar.cc/300?u=${photoId}`;

        employees.push({
            id: photoId,
            name: `${fName} ${lName}`,
            gender: gender,
            role: role,
            department: dept,
            email: `${fName.toLowerCase()}.${lName.toLowerCase()}@kawase.com.sa`,
            phone: `05${Math.floor(Math.random() * 90000000 + 10000000)}`,
            joinDate: `${joinYear}-${String(joinMonth).padStart(2, '0')}-${String(joinDay).padStart(2, '0')}`,
            status: Math.random() > 0.1 ? 'active' : 'on_leave',
            avatar: avatarUrl,
            idCard: `https://placehold.co/600x400/e2e8f0/1e293b?text=ID+Card+${photoId}`
        });
    }

    filteredEmployees = [...employees];
    updateStats();
}

// Utility: debounce to limit rapid calls
function debounce(fn, delay = 200) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// Render Employees
function renderEmployees() {
    const grid = document.getElementById('employeesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    if (filteredEmployees.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: #64748b; font-size: 1.2rem;"><i class="fas fa-search" style="font-size: 2rem; margin-bottom: 15px; display: block; opacity: 0.5;"></i>لا يوجد موظفين مطابقين للبحث</div>';
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = filteredEmployees.slice(start, end);

    paginatedItems.forEach(emp => {
        const statusClass = emp.status === 'active' ? 'status-active' : 'status-leave';
        const statusText = emp.status === 'active' ? 'نشط' : 'إجازة';

        const card = document.createElement('div');
        card.className = 'employee-card';
        // Add debounce to prevent rapid clicks
        card.onclick = debounce(() => openEmployeeModal(emp.id));
        card.style.cursor = 'pointer';

        card.innerHTML = `
            <div class="card-header">
                <div class="status-dot ${statusClass}" title="${statusText}"></div>
                <div class="quick-actions">
                    <button class="action-btn edit-btn" onclick="openEmployeeModal(${emp.id}, true); event.stopPropagation();" title="تعديل سريع">
                        <i class="fas fa-pen"></i>
                    </button>
                    <button class="action-btn delete-btn" onclick="openEmployeeModal(${emp.id}, true); setTimeout(deleteCurrentEmployee, 100); event.stopPropagation();" title="حذف سريع">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
                <img src="${emp.avatar}" alt="${emp.name}" class="employee-avatar">
            </div>
            <div class="card-body">
                <h3 class="employee-name">${emp.name}</h3>
                <span class="employee-role">${emp.role}</span>
                
                <div class="info-grid">
                    <div class="info-item">
                        <label>القسم</label>
                        <span>${emp.department}</span>
                    </div>
                    <div class="info-item">
                        <label>الرقم الوظيفي</label>
                        <span>#${emp.id}</span>
                    </div>
                </div>

                <div class="docs-preview">
                    <div class="doc-thumb">
                        <img src="${emp.idCard}" alt="ID">
                        <span class="doc-tooltip">بطاقة الهوية</span>
                    </div>
                    <div class="doc-thumb" style="background: #e0f2fe; color: #0284c7;" onclick="openEmployeeModal(${emp.id})">
                        <i class="fas fa-file-contract"></i>
                        <span class="doc-tooltip">العقد</span>
                    </div>
                </div>
                <button type="button" class="btn btn-primary view-details-btn" onclick="openEmployeeModal(${emp.id}); event.stopPropagation(); return false;" style="margin-top: 10px;">
                    <i class="fas fa-eye"></i> تفاصيل
                </button>
            </div>
        `;
        grid.appendChild(card);
    });

    renderPagination();
}

// Prevent propagation for button clicks
document.addEventListener('click', e => {
    if (e.target.closest('.view-details-btn')) {
        e.stopPropagation();
    }
});

// Pagination Logic (Slider)
function renderPagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';

    const pageCount = Math.ceil(filteredEmployees.length / itemsPerPage);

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

    // Inject slider style if not exists (reuse from clients or add new)
    if (!document.getElementById('slider-style-emp')) {
        const style = document.createElement('style');
        style.id = 'slider-style-emp';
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
        renderEmployees();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    container.appendChild(info);
    container.appendChild(slider);
    pagination.appendChild(container);
}

// Filter Logic
let activeFilters = {
    search: '',
    dept: '',
    role: '',
    status: '',
    gender: ''
};

function toggleFilterPanel() {
    const panel = document.getElementById('filterPanel');
    if (panel) panel.style.display = panel.style.display === 'none' ? 'block' : 'none';

    // Populate dropdowns if empty
    const deptSelect = document.getElementById('filterDept');
    if (deptSelect && deptSelect.options.length <= 1) {
        const depts = [...new Set(employees.map(e => e.department))];
        depts.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d;
            opt.textContent = d;
            deptSelect.appendChild(opt);
        });
    }

    const roleSelect = document.getElementById('filterRole');
    if (roleSelect && roleSelect.options.length <= 1) {
        const roles = [...new Set(employees.map(e => e.role))];
        roles.forEach(r => {
            const opt = document.createElement('option');
            opt.value = r;
            opt.textContent = r;
            roleSelect.appendChild(opt);
        });
    }
}

function filterByGender(gender) {
    activeFilters.gender = gender === 'all' ? '' : gender;

    // Update Badges UI
    document.querySelectorAll('.stat-badge').forEach(b => b.classList.remove('active'));
    if (gender === 'all') document.getElementById('badge-all').classList.add('active');
    else if (gender === 'male') document.getElementById('badge-male').classList.add('active');
    else if (gender === 'female') document.getElementById('badge-female').classList.add('active');

    // Sync with dropdown if exists
    const filterGender = document.getElementById('filterGender');
    if (filterGender) filterGender.value = activeFilters.gender;

    applyFilters();
}

function applyFilters() {
    // Get values from inputs
    const searchInput = document.getElementById('employeeSearch');
    activeFilters.search = searchInput ? searchInput.value.toLowerCase() : '';

    const filterDept = document.getElementById('filterDept');
    activeFilters.dept = filterDept ? filterDept.value : '';

    const filterRole = document.getElementById('filterRole');
    activeFilters.role = filterRole ? filterRole.value : '';

    const filterStatus = document.getElementById('filterStatus');
    activeFilters.status = filterStatus ? filterStatus.value : '';

    // Gender is handled by filterByGender or dropdown
    // activeFilters.gender is already set

    filteredEmployees = employees.filter(emp => {
        const matchesSearch = emp.name.toLowerCase().includes(activeFilters.search) ||
            String(emp.id).includes(activeFilters.search) ||
            emp.department.toLowerCase().includes(activeFilters.search);
        const matchesDept = !activeFilters.dept || emp.department === activeFilters.dept;
        const matchesRole = !activeFilters.role || emp.role === activeFilters.role;
        const matchesStatus = !activeFilters.status || emp.status === activeFilters.status;
        const matchesGender = !activeFilters.gender || emp.gender === activeFilters.gender;

        return matchesSearch && matchesDept && matchesRole && matchesStatus && matchesGender;
    });

    currentPage = 1;
    renderEmployees();
    // We don't update stats here to keep showing total DB stats as per common dashboard patterns, 
    // or we could update them to show "Filtered Results: X". 
    // Let's stick to total stats for the top badges as they act as quick filters themselves.
}

// Search Logic (Redirects to applyFilters)
function filterEmployees(query) {
    applyFilters();
}

// Filter Menu Logic
function toggleFilterMenu() {
    const menu = document.getElementById('filterMenu');
    menu.classList.toggle('show');
}

function resetFilters() {
    document.getElementById('filterDept').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('filterGender').value = '';
    document.getElementById('employeeSearch').value = '';

    // Reset badges
    document.querySelectorAll('.stat-badge').forEach(b => b.classList.remove('active'));
    document.getElementById('badge-all').classList.add('active');

    activeFilters = {
        search: '',
        dept: '',
        role: '',
        status: '',
        gender: ''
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

// Stats
function updateStats() {
    const totalEl = document.getElementById('totalEmployees');
    const maleEl = document.getElementById('maleCount');
    const femaleEl = document.getElementById('femaleCount');

    if (totalEl) totalEl.textContent = filteredEmployees.length;
    if (maleEl) maleEl.textContent = filteredEmployees.filter(e => e.gender === 'male').length;
    if (femaleEl) femaleEl.textContent = filteredEmployees.filter(e => e.gender === 'female').length;
}

// Modal Logic & CRUD
// Modal Logic & CRUD
function openEmployeeModal(id, autoEdit = false) {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    // Populate Data
    document.getElementById('empId').value = emp.id;
    document.getElementById('modalAvatar').src = emp.avatar;

    // Display Fields
    document.getElementById('modalNameDisplay').textContent = emp.name;
    document.getElementById('modalRoleDisplay').textContent = emp.role;
    document.getElementById('modalIdDisplay').textContent = `#${emp.id}`;
    document.getElementById('modalDeptDisplay').textContent = emp.department;
    document.getElementById('modalJoinDateDisplay').textContent = emp.joinDate;
    document.getElementById('modalEmailDisplay').textContent = emp.email;
    document.getElementById('modalPhoneDisplay').textContent = emp.phone;
    document.getElementById('modalStatusDisplay').textContent = emp.status === 'active' ? 'نشط' : 'إجازة';

    document.getElementById('modalIdCard').src = emp.idCard;

    // Input Fields (Populate for potential editing)
    document.getElementById('modalNameInput').value = emp.name;
    document.getElementById('modalRoleInput').value = emp.role;
    document.getElementById('modalIdInput').value = emp.id;
    document.getElementById('modalDeptInput').value = emp.department;
    document.getElementById('modalJoinDateInput').value = emp.joinDate;
    document.getElementById('modalEmailInput').value = emp.email;
    document.getElementById('modalPhoneInput').value = emp.phone;
    document.getElementById('modalStatusInput').value = emp.status;
    document.getElementById('modalAvatarInput').value = emp.avatar;
    document.getElementById('modalIdCardInput').value = emp.idCard;

    document.getElementById('employeeModal').style.display = 'flex';

    if (autoEdit) {
        enableEditMode();
    } else {
        disableEditMode(false); // false = don't reload
    }

    // Track in Linked List
    if (typeof trackView === 'function') {
        trackView(emp.id, emp.name, emp.avatar, 'employee');
    }
}

function openAddEmployeeModal() {
    // Reset form
    document.getElementById('employeeForm').reset();
    document.getElementById('empId').value = '';

    // Set default images/placeholders
    document.getElementById('modalAvatar').src = 'https://via.placeholder.com/150';
    document.getElementById('modalIdCard').src = 'https://placehold.co/600x400?text=Upload+ID';

    // Enable edit mode immediately
    enableEditMode();

    // Hide delete button for new entry
    document.getElementById('deleteBtn').style.display = 'none';

    document.getElementById('employeeModal').style.display = 'flex';
}

function enableEditMode() {
    // Toggle Buttons
    document.getElementById('editBtn').style.display = 'none';
    document.getElementById('deleteBtn').style.display = 'inline-block'; // Show delete in edit mode if existing
    if (!document.getElementById('empId').value) document.getElementById('deleteBtn').style.display = 'none'; // Hide if new

    document.getElementById('saveBtn').style.display = 'inline-block';
    document.getElementById('cancelBtn').style.display = 'inline-block';

    // Toggle Fields
    const displayFields = document.querySelectorAll('[id$="Display"]');
    const inputFields = document.querySelectorAll('[id$="Input"]');

    displayFields.forEach(el => el.style.display = 'none');
    inputFields.forEach(el => el.style.display = 'block');

    document.getElementById('avatarInputGroup').style.display = 'block';
    document.getElementById('modalIdCardInput').style.display = 'block';
}

function disableEditMode(shouldReload = true) {
    // Toggle Buttons
    document.getElementById('editBtn').style.display = 'inline-block';
    document.getElementById('deleteBtn').style.display = 'inline-block';
    document.getElementById('saveBtn').style.display = 'none';
    document.getElementById('cancelBtn').style.display = 'none';

    // Toggle Fields
    const displayFields = document.querySelectorAll('[id$="Display"]');
    const inputFields = document.querySelectorAll('[id$="Input"]');

    displayFields.forEach(el => el.style.display = 'block'); // Or inline-block depending on element
    inputFields.forEach(el => el.style.display = 'none');

    document.getElementById('avatarInputGroup').style.display = 'none';
    document.getElementById('modalIdCardInput').style.display = 'none';

    // If we were adding a new one and cancelled, close modal
    if (!document.getElementById('empId').value) {
        closeEmployeeModal();
    } else if (shouldReload) {
        // Re-render view to reset changes
        openEmployeeModal(parseInt(document.getElementById('empId').value));
    }
}

function handleEmployeeSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('empId').value;
    const formData = {
        name: document.getElementById('modalNameInput').value,
        role: document.getElementById('modalRoleInput').value,
        department: document.getElementById('modalDeptInput').value,
        joinDate: document.getElementById('modalJoinDateInput').value,
        email: document.getElementById('modalEmailInput').value,
        phone: document.getElementById('modalPhoneInput').value,
        status: document.getElementById('modalStatusInput').value,
        avatar: document.getElementById('modalAvatarInput').value || 'https://via.placeholder.com/150',
        idCard: document.getElementById('modalIdCardInput').value || 'https://placehold.co/600x400?text=ID+Card'
    };

    if (id) {
        // Edit
        const index = employees.findIndex(e => e.id == id);
        if (index > -1) {
            employees[index] = { ...employees[index], ...formData, id: parseInt(id) };
            showToast('تم تحديث بيانات الموظف بنجاح', 'success');
            saveEmployees();
        }
    } else {
        // Add
        const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1001;
        // Determine gender for placeholder if needed, or just use generic
        const gender = 'male'; // Default
        employees.unshift({ ...formData, id: newId, gender: gender });
        saveEmployees();
        showToast('تم إضافة الموظف بنجاح', 'success');
    }

    filteredEmployees = [...employees]; // Reset filter
    currentPage = 1;
    renderEmployees();
    updateStats();
    closeEmployeeModal();
}

function deleteCurrentEmployee() {
    const id = parseInt(document.getElementById('empId').value);
    if (confirm('هل أنت متأكد من حذف هذا الموظف؟ لا يمكن التراجع عن هذا الإجراء.')) {
        employees = employees.filter(e => e.id !== id);
        filteredEmployees = filteredEmployees.filter(e => e.id !== id);
        saveEmployees();
        renderEmployees();
        updateStats();
        showToast('تم حذف الموظف بنجاح', 'success');
        closeEmployeeModal();
    }
}

function closeEmployeeModal() {
    document.getElementById('employeeModal').style.display = 'none';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadEmployees();
    renderEmployees();
});

// Close modal on outside click
// Close modal on outside click
window.addEventListener('click', function (event) {
    const modal = document.getElementById('employeeModal');
    if (event.target == modal) {
        closeEmployeeModal();
    }
});

// Export / Import Functions
function exportEmployees() {
    const dataStr = JSON.stringify(employees, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employees_data.json';
    a.click();
    URL.revokeObjectURL(url);
}

function importEmployees(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);
            if (Array.isArray(data)) {
                employees = data;
                saveEmployees();
                filteredEmployees = [...employees];
                renderEmployees();
                updateStats();
                showToast('تم استيراد بيانات الموظفين بنجاح', 'success');
            } else {
                showToast('ملف الاستيراد غير صالح', 'error');
            }
        } catch (err) {
            showToast('خطأ في قراءة ملف الاستيراد', 'error');
        }
    };
    reader.readAsText(file);
}
