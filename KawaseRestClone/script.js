const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            // Toggle Nav
            nav.classList.toggle('nav-active');

            // Animate Links
            navLinks.forEach((link, index) => {
                if (link.style.animation) {
                    link.style.animation = '';
                } else {
                    link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
                }
            });

            // Burger Animation
            burger.classList.toggle('toggle');
        });
    }
}

const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const nav = document.querySelector('.nav-links');
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                document.querySelector('.burger').classList.remove('toggle');
                document.querySelectorAll('.nav-links li').forEach(link => {
                    link.style.animation = '';
                });
            }
        });
    });
}

// Initialize functions
navSlide();
smoothScroll();
initHeroSlider();

function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideInterval = 5000; // Change slide every 5 seconds

    if (slides.length === 0) return;

    setInterval(() => {
        if (slides[currentSlide]) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            if (slides[currentSlide]) {
                slides[currentSlide].classList.add('active');
            }
        }
    }, slideInterval);
}

// Statistics Counter Animation
const statsSection = document.querySelector('.stats-section');
const counters = document.querySelectorAll('.counter');
let started = false; // Function started ? No

window.onscroll = function () {
    if (statsSection && isScrolledIntoView(statsSection)) {
        if (!started) {
            counters.forEach(counter => startCount(counter));
        }
        started = true;
    }
};

function isScrolledIntoView(el) {
    const rect = el.getBoundingClientRect();
    const elemTop = rect.top;
    const elemBottom = rect.bottom;
    // Only completely visible elements return true:
    // return (elemTop >= 0) && (elemBottom <= window.innerHeight);
    // Partially visible elements return true:
    return elemTop < window.innerHeight && elemBottom >= 0;
}

function startCount(el) {
    const target = +el.getAttribute('data-target');
    const count = +el.innerText;
    const speed = 200; // Lower is slower
    const inc = target / speed;

    if (count < target) {
        el.innerText = Math.ceil(count + inc);
        setTimeout(() => startCount(el), 20); // Update every 20ms
    } else {
        el.innerText = target;
    }
}

// Rating Modal Logic
// Rating Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    const ratingModal = document.getElementById('ratingModal');
    const rateUsBtn = document.getElementById('rateUsBtn');
    const closeModal = document.querySelector('.close-modal');
    const stars = document.querySelectorAll('.stars i');
    const submitRatingBtn = document.getElementById('submitRating');
    const ratingComment = document.getElementById('ratingComment');
    const ratingText = document.querySelector('.rating-text');
    const ratingFace = document.getElementById('ratingFace');
    let currentRating = 0;

    const ratingLabels = {
        1: 'سيء جداً',
        2: 'سيء',
        3: 'متوسط',
        4: 'جيد',
        5: 'ممتاز'
    };

    const faces = {
        0: '😶',
        1: '😠',
        2: '😞',
        3: '😐',
        4: '😊',
        5: '🤩'
    };

    if (rateUsBtn && ratingModal) {
        rateUsBtn.addEventListener('click', () => {
            ratingModal.style.display = 'flex';
        });

        closeModal.addEventListener('click', () => {
            ratingModal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === ratingModal) {
                ratingModal.style.display = 'none';
            }
        });

        stars.forEach(star => {
            star.addEventListener('mouseover', () => {
                const val = parseInt(star.getAttribute('data-value'));
                highlightStars(val);
                ratingText.textContent = ratingLabels[val];
                if (ratingFace) {
                    ratingFace.textContent = faces[val];
                    ratingFace.style.animation = 'none';
                    ratingFace.offsetHeight; /* trigger reflow */
                    ratingFace.style.animation = 'popIn 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                }
            });

            star.addEventListener('mouseout', () => {
                highlightStars(currentRating);
                ratingText.textContent = currentRating > 0 ? ratingLabels[currentRating] : 'اختر التقييم';
                if (ratingFace) ratingFace.textContent = faces[currentRating];
            });

            star.addEventListener('click', () => {
                currentRating = parseInt(star.getAttribute('data-value'));
                highlightStars(currentRating);
                if (ratingFace) ratingFace.textContent = faces[currentRating];

                // Add pulse animation to selected stars
                stars.forEach((s, index) => {
                    if (index < currentRating) {
                        s.classList.add('active');
                        s.style.animation = 'none';
                        s.offsetHeight; /* trigger reflow */
                        s.style.animation = 'pulse 0.3s ease';
                    }
                });
            });
        });

        function highlightStars(count) {
            stars.forEach(star => {
                const val = parseInt(star.getAttribute('data-value'));
                if (val <= count) {
                    star.classList.add('hovered');
                    star.style.color = 'var(--secondary-color)';
                } else {
                    star.classList.remove('hovered');
                    star.style.color = '#cbd5e1';
                }
            });
        }

        submitRatingBtn.addEventListener('click', () => {
            if (currentRating === 0) {
                showToast('الرجاء اختيار عدد النجوم للتقييم', 'warning');
                return;
            }

            const comment = ratingComment.value;

            // Simulate API call
            const originalText = submitRatingBtn.innerHTML;
            submitRatingBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            submitRatingBtn.disabled = true;

            setTimeout(() => {
                ratingModal.style.display = 'none';
                showToast('شكراً لك! تم استلام تقييمك بنجاح', 'success');

                // Reset form
                submitRatingBtn.innerHTML = originalText;
                submitRatingBtn.disabled = false;
                currentRating = 0;
                highlightStars(0);
                ratingComment.value = '';
                ratingText.textContent = 'اختر التقييم';
                if (ratingFace) ratingFace.textContent = faces[0];
            }, 1500);
        });
    }
});

// Custom Language Selector Logic
document.addEventListener('DOMContentLoaded', () => {
    const langSelect = document.getElementById('languageSelect');

    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            const langCode = e.target.value;
            changeGoogleTranslateLanguage(langCode);
        });
    }

    // Function to trigger Google Translate
    // Function to trigger Google Translate
    function changeGoogleTranslateLanguage(langCode) {
        const googleCombo = document.querySelector('.goog-te-combo');

        if (googleCombo) {
            googleCombo.value = langCode;
            googleCombo.dispatchEvent(new Event('change'));
        } else {
            // If combo not found, it might be because of loading delay or local file restrictions
            // We set the cookie and force a reload which usually fixes it
            const currentLang = 'ar';
            if (langCode !== currentLang) {
                document.cookie = `googtrans=/${currentLang}/${langCode}; path=/`;
            } else {
                document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC';
            }

            // Reload the page to apply the cookie (or try to load the widget again)
            setTimeout(() => {
                location.reload();
            }, 500);
        }
    }
});

// Project Filtering Logic
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');
                let count = 0;

                projectCards.forEach(card => {
                    const categoryMatch = filterValue === 'all' || card.getAttribute('data-category') === filterValue;

                    if (categoryMatch) {
                        if (filterValue === 'all') {
                            // Show all, no limit
                            card.classList.remove('hide');
                            card.classList.add('show');
                        } else {
                            // Specific category, limit to 3
                            if (count < 3) {
                                card.classList.remove('hide');
                                card.classList.add('show');
                                count++;
                            } else {
                                card.classList.add('hide');
                                card.classList.remove('show');
                            }
                        }
                    } else {
                        card.classList.add('hide');
                        card.classList.remove('show');
                    }
                });
            });
        });

        // Initial filter to show only 3 items on load
        const activeBtn = document.querySelector('.filter-btn.active');
        if (activeBtn) activeBtn.click();
    }
});

// Project Details Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    const projectModal = document.getElementById('projectModal');
    if (projectModal) {
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalCategory = document.getElementById('modalCategory');
        const modalDescription = document.getElementById('modalDescription');

        // New elements
        const modalLocation = document.getElementById('modalLocation');
        const modalYear = document.getElementById('modalYear');
        const modalClient = document.getElementById('modalClient');
        const modalArea = document.getElementById('modalArea');

        const closeModal = projectModal.querySelector('.close-modal');
        const detailBtns = document.querySelectorAll('.project-card .btn-secondary, .project-full-card');

        // Open Modal
        detailBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.project-card') || btn.closest('.project-full-card');
                const img = card.querySelector('img').src;
                const title = card.querySelector('h3').innerText;
                const category = card.getAttribute('data-category');
                const description = card.getAttribute('data-description');

                // Extract new metadata
                const location = card.getAttribute('data-location') || 'الرياض';
                const year = card.getAttribute('data-year') || '2024';
                const client = card.getAttribute('data-client') || 'عميل خاص';
                const area = card.getAttribute('data-area') || 'غير محدد';

                modalImage.src = img;
                modalTitle.innerText = title;

                // Translate category for display
                let displayCategory = category;
                if (category === 'residential') displayCategory = 'سكني';
                else if (category === 'commercial') displayCategory = 'تجاري';
                else if (category === 'industrial') displayCategory = 'صناعي';

                modalCategory.innerText = displayCategory;
                modalDescription.innerText = description;

                // Populate new fields
                if (modalLocation) modalLocation.innerText = location;
                if (modalYear) modalYear.innerText = year;
                if (modalClient) modalClient.innerText = client;
                if (modalArea) modalArea.innerText = area;
                projectModal.style.display = 'flex';
            });
        });

        // Close Modal
        closeModal.addEventListener('click', () => {
            projectModal.style.display = 'none';
        });

        // Close on click outside
        window.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                projectModal.style.display = 'none';
            }
        });

        // Handle "Request Similar Consultation" Button
        const requestBtn = projectModal.querySelector('.modal-actions .btn-primary');
        if (requestBtn) {
            requestBtn.addEventListener('click', (e) => {
                // If we are on index.html, handle scroll and pre-fill
                if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
                    e.preventDefault();

                    const projectTitle = modalTitle.innerText;
                    const contactSection = document.getElementById('contact');
                    const messageField = document.getElementById('contactMessage');
                    const contactForm = document.getElementById('contactForm');

                    // Close Modal
                    projectModal.style.display = 'none';

                    // Scroll to contact
                    if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth' });

                        // Highlight contact info
                        const contactInfo = contactSection.querySelector('.contact-info');
                        if (contactInfo) {
                            setTimeout(() => {
                                contactInfo.classList.add('highlight');
                                setTimeout(() => {
                                    contactInfo.classList.remove('highlight');
                                }, 2000);
                            }, 800);
                        }

                        // Pre-fill message
                        if (messageField) {
                            messageField.value = `أرغب في الحصول على استشارة لمشروع مماثل لمشروع: ${projectTitle}`;
                            messageField.focus();
                        }

                        // Add beauty highlight effect
                        if (contactForm) {
                            contactForm.classList.add('form-highlight');
                            setTimeout(() => {
                                contactForm.classList.remove('form-highlight');
                            }, 1500);
                        }
                    }
                }
                // If on projects.html, the default link behavior will take them to index.html#contact
            });
        }
    }
});

// Dashboard View Switching Logic
document.addEventListener('DOMContentLoaded', () => {
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a[data-view]');
    const views = document.querySelectorAll('.dashboard-view');

    if (sidebarLinks.length > 0) {
        sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetViewId = link.getAttribute('data-view');

                // Update Sidebar Active State
                sidebarLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');

                // Update View Visibility
                views.forEach(view => {
                    if (view.id === `view-${targetViewId}`) {
                        view.style.display = 'block';
                        // Add animation class if needed
                    } else {
                        view.style.display = 'none';
                    }
                });
            });
        });
    }
});

// Helper function for inline onclick calls
function switchView(viewName) {
    const link = document.querySelector(`.sidebar-nav a[data-view="${viewName}"]`);
    if (link) {
        link.click();
    }
}

// Dashboard Project Modal Logic
function openDashboardProject(element) {
    const modal = document.getElementById('projectModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalDescription = document.getElementById('modalDescription');

    // New elements
    const modalLocation = document.getElementById('modalLocation');
    const modalYear = document.getElementById('modalYear');
    const modalClient = document.getElementById('modalClient');
    const modalArea = document.getElementById('modalArea');
    const modalGallerySection = document.getElementById('modalGallerySection');
    const modalGalleryGrid = document.getElementById('modalGalleryGrid');
    const modalDocsSection = document.getElementById('modalDocsSection');
    const modalDocsList = document.getElementById('modalDocsList');

    const closeModalBtn = modal.querySelector('.close-modal');

    if (modal) {
        const title = element.getAttribute('data-title');
        const category = element.getAttribute('data-category');
        const img = element.getAttribute('data-img');
        const desc = element.getAttribute('data-desc');
        const projectId = element.id ? element.id.replace('project-', '') : null;

        // Extract new metadata
        const location = element.getAttribute('data-location') || 'الرياض';
        const year = element.getAttribute('data-year') || '2024';
        const client = element.getAttribute('data-client') || 'عميل خاص';
        const area = element.getAttribute('data-area') || 'غير محدد';

        modalTitle.textContent = title;
        modalCategory.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        modalImage.src = img;
        modalDescription.textContent = desc;

        // Populate new fields
        if (modalLocation) modalLocation.innerText = location;
        if (modalYear) modalYear.innerText = year;
        if (modalClient) modalClient.innerText = client;
        if (modalArea) modalArea.innerText = area;

        // Handle Gallery
        if (modalGallerySection && modalGalleryGrid) {
            modalGalleryGrid.innerHTML = '';
            const gallery = projectGalleries[projectId] || [];

            if (gallery.length > 0) {
                modalGallerySection.style.display = 'block';
                gallery.forEach((item, index) => {
                    const imgWrapper = document.createElement('div');
                    imgWrapper.className = 'gallery-item';
                    imgWrapper.innerHTML = `
                        <img src="${item.url}" alt="${item.name}" onclick="window.open('${item.url}', '_blank')">
                        <button class="gallery-delete-btn" onclick="removeGalleryImage(event, '${projectId}', ${index})" title="حذف الصورة">
                            <i class="fas fa-times"></i>
                        </button>
                    `;
                    modalGalleryGrid.appendChild(imgWrapper);
                });
            } else {
                modalGallerySection.style.display = 'none';
            }
        }

        // Handle Project Documents
        if (modalDocsSection && modalDocsList) {
            modalDocsList.innerHTML = '';
            const docs = projectDocuments[projectId] || [];

            if (docs.length > 0) {
                modalDocsSection.style.display = 'block';
                docs.forEach((doc, index) => {
                    const docItem = document.createElement('div');
                    docItem.className = 'doc-card';

                    let iconClass = 'fa-file-alt';
                    if (doc.type.includes('pdf')) iconClass = 'fa-file-pdf';
                    else if (doc.type.includes('word')) iconClass = 'fa-file-word';

                    docItem.innerHTML = `
                        <div class="doc-icon" onclick="viewDocument('${doc.name}')" style="cursor: pointer;">
                            <i class="fas ${iconClass}"></i>
                        </div>
                        <div class="doc-info" onclick="viewDocument('${doc.name}')" style="cursor: pointer;">
                            <h4>${doc.name}</h4>
                            <p>${(doc.size / (1024 * 1024)).toFixed(2)} MB</p>
                        </div>
                        <div class="doc-actions">
                            <button class="btn-icon" onclick="viewDocument('${doc.name}')" title="عرض"><i class="fas fa-eye"></i></button>
                            <button class="btn-icon" onclick="downloadDocument('${doc.name}')" title="تحميل"><i class="fas fa-download"></i></button>
                            <button class="btn-icon delete-btn" onclick="removeProjectDocument(event, '${projectId}', ${index})" title="حذف"><i class="fas fa-trash-alt"></i></button>
                        </div>
                    `;

                    modalDocsList.appendChild(docItem);
                });
            } else {
                modalDocsSection.style.display = 'none';
            }
        }

        modal.style.display = 'flex';

        closeModalBtn.onclick = () => {
            modal.style.display = 'none';
        }

        window.onclick = (event) => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }
    }
}

function removeGalleryImage(event, projectId, index) {
    event.stopPropagation(); // Prevent opening the image
    if (confirm('هل أنت متأكد من حذف هذه الصورة من المعرض؟')) {
        if (projectGalleries[projectId]) {
            projectGalleries[projectId].splice(index, 1);

            // Refresh the gallery view in the modal
            const element = document.getElementById(`project-${projectId}`);
            if (element) {
                openDashboardProject(element);
            }

            showToast('تم حذف الصورة من المعرض', 'info');
        }
    }
}

function removeProjectDocument(event, projectId, index) {
    event.stopPropagation();
    if (confirm('هل أنت متأكد من حذف هذا المستند من المشروع؟')) {
        if (projectDocuments[projectId]) {
            projectDocuments[projectId].splice(index, 1);

            // Refresh the view
            const element = document.getElementById(`project-${projectId}`);
            if (element) {
                openDashboardProject(element);
            }

            showToast('تم حذف المستند من المشروع', 'info');
        }
    }
}



// Dashboard Modal Functions
function openAddProjectModal() {
    const modal = document.getElementById('addProjectModal');
    if (modal) {
        modal.style.display = 'flex';
        initProjectUploadLogic();
    }
}

function handleAddProject(event) {
    event.preventDefault();
    const form = event.target;
    const title = document.getElementById('newProjectTitle').value;
    const category = document.getElementById('newProjectCategory').value;
    const location = document.getElementById('newProjectLocation').value;
    const desc = document.getElementById('newProjectDesc').value;
    const imageInput = document.getElementById('projectImageInput');
    const files = imageInput.files;

    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الحفظ...';
    btn.disabled = true;

    setTimeout(() => {
        const projectId = 'project-' + Date.now();
        const mainImg = files.length > 0 ? URL.createObjectURL(files[0]) : 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

        // Create Project Card
        const projectCard = document.createElement('div');
        projectCard.className = 'card project-full-card';
        projectCard.id = projectId;
        projectCard.setAttribute('onclick', 'openDashboardProject(this)');
        projectCard.setAttribute('data-title', title);
        projectCard.setAttribute('data-category', category);
        projectCard.setAttribute('data-img', mainImg);
        projectCard.setAttribute('data-desc', desc);
        projectCard.setAttribute('data-location', location);
        projectCard.setAttribute('data-year', new Date().getFullYear());

        projectCard.innerHTML = `
            <img src="${mainImg}" alt="${title}">
            <div class="p-4">
                <div class="flex justify-between items-center mb-2">
                    <h3>${title}</h3>
                    <span class="badge warning">جديد</span>
                </div>
                <p class="text-sm text-gray-500 mb-4">${desc.substring(0, 50)}...</p>
                <div class="progress-bar mb-2">
                    <div class="progress" style="width: 0%"></div>
                </div>
                <div class="flex justify-between text-sm">
                    <span>الإنجاز: 0%</span>
                    <span>الموقع: ${location}</span>
                </div>
            </div>
        `;

        // Add to Projects Grid
        const grid = document.querySelector('#view-projects .projects-grid');
        if (grid) grid.prepend(projectCard);

        // Update Project Selection Dropdowns
        const dropdown = document.getElementById('projectSelectDropdown');
        if (dropdown) {
            const option = document.createElement('option');
            option.value = projectId.replace('project-', '');
            option.text = title;
            dropdown.add(option);
        }

        // Initialize Gallery and Documents for this project
        const shortId = projectId.replace('project-', '');
        projectGalleries[shortId] = [];
        projectDocuments[shortId] = [];

        // Save uploaded images to gallery AND documents section
        Array.from(files).forEach(file => {
            const fileUrl = URL.createObjectURL(file);

            // Add to Gallery
            projectGalleries[shortId].push({
                name: file.name,
                url: fileUrl
            });

            // Add to Project Documents
            projectDocuments[shortId].push({
                name: `صورة: ${file.name}`,
                url: fileUrl,
                type: file.type,
                size: file.size
            });

            // Add to Global Documents UI
            addDocumentToUI(file, fileUrl);
        });

        // Add to Timeline
        const timeline = document.querySelector('.timeline-container');
        if (timeline) {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item pending';
            timelineItem.innerHTML = `
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <h4>${title}</h4>
                    <p>المرحلة: تم الإضافة حديثاً</p>
                    <span class="date">الموعد المتوقع: يحدد لاحقاً</span>
                </div>
            `;
            timeline.prepend(timelineItem);
        }

        closeModal('addProjectModal');
        showToast('تم إضافة المشروع الجديد بنجاح!', 'success');
        addActivity('project', `تم إضافة مشروع جديد: <strong>${title}</strong>`, title, 'مشروع جديد', 'info');
        btn.innerHTML = originalText;
        btn.disabled = false;
        form.reset();
        document.getElementById('projectImageList').innerHTML = '';
    }, 2000);
}

function initProjectUploadLogic() {
    const dropZone = document.getElementById('projectDropZone');
    const fileInput = document.getElementById('projectImageInput');
    const fileList = document.getElementById('projectImageList');

    if (!dropZone || !fileInput) return;

    dropZone.onclick = () => fileInput.click();
    fileInput.onchange = () => handleProjectFiles(fileInput.files);

    dropZone.ondragover = (e) => { e.preventDefault(); dropZone.classList.add('dragover'); };
    dropZone.ondragleave = () => dropZone.classList.remove('dragover');
    dropZone.ondrop = (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        handleProjectFiles(e.dataTransfer.files);
    };

    function handleProjectFiles(files) {
        fileList.innerHTML = '';
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const fileItem = document.createElement('div');
                fileItem.className = 'file-item';
                fileItem.innerHTML = `
                    <i class="fas fa-image"></i>
                    <span>${file.name}</span>
                    <i class="fas fa-times remove-file" onclick="this.parentElement.remove()"></i>
                `;
                fileList.appendChild(fileItem);
            }
        });
    }
}

function openPriceOfferModal() {
    const modal = document.getElementById('priceOfferModal');
    if (modal) modal.style.display = 'flex';
}

function openUploadDocModal() {
    const modal = document.getElementById('uploadDocModal');
    if (modal) {
        modal.style.display = 'flex';
        initUploadLogic();
    }
}

function openBookVisitModal() {
    const modal = document.getElementById('bookVisitModal');
    if (modal) modal.style.display = 'flex';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
}

// Close modals when clicking outside or pressing Escape
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

window.onkeydown = function (event) {
    if (event.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
}

// Global state for uploaded files
const projectGalleries = {
    'yasmine': [],
    'narjis': [],
    'olaya': [],
    'malqa': [],
    'kafd': [],
    'hospital': [],
    'ritz': [],
    'library': [],
    'new': []
};

const projectDocuments = {
    'yasmine': [
        { name: 'عقد مشروع الياسمين', url: '#', type: 'application/pdf', size: 2500000 },
        { name: 'رخصة البناء - الياسمين', url: '#', type: 'application/pdf', size: 1800000 },
        { name: 'تقرير الإنجاز الشهري', url: '#', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: 1200000 }
    ],
    'narjis': [
        { name: 'رخصة البناء - النرجس', url: '#', type: 'application/pdf', size: 3800000 },
        { name: 'عقد مجمع النرجس', url: '#', type: 'application/pdf', size: 3200000 }
    ],
    'olaya': [
        { name: 'عقد برج العليا', url: '#', type: 'application/pdf', size: 4200000 },
        { name: 'رخصة البناء - العليا', url: '#', type: 'application/pdf', size: 2100000 },
        { name: 'مخططات الطابق الأرضي', url: '#', type: 'image/jpeg', size: 5100000 }
    ],
    'malqa': [
        { name: 'عقد قصر الملقا', url: '#', type: 'application/pdf', size: 3100000 },
        { name: 'رخصة بناء الملقا', url: '#', type: 'application/pdf', size: 2800000 }
    ],
    'kafd': [
        { name: 'عقد KAFD Tower', url: '#', type: 'application/pdf', size: 5500000 },
        { name: 'رخصة بناء KAFD', url: '#', type: 'application/pdf', size: 3500000 },
        { name: 'تصاريح العمل الخاصة', url: '#', type: 'application/pdf', size: 1900000 }
    ],
    'hospital': [
        { name: 'عقد المستشفى التخصصي', url: '#', type: 'application/pdf', size: 4800000 },
        { name: 'رخصة التشغيل الطبي', url: '#', type: 'application/pdf', size: 2400000 },
        { name: 'مخططات الأنظمة الطبية', url: '#', type: 'application/pdf', size: 7200000 }
    ],
    'ritz': [
        { name: 'عقد فندق الريتز', url: '#', type: 'application/pdf', size: 6100000 },
        { name: 'رخصة ترميم الفندق', url: '#', type: 'application/pdf', size: 3400000 }
    ],
    'library': [
        { name: 'عقد مكتبة الملك فهد', url: '#', type: 'application/pdf', size: 2900000 },
        { name: 'رخصة بناء المكتبة', url: '#', type: 'application/pdf', size: 2200000 },
        { name: 'مخططات الواجهات الزجاجية', url: '#', type: 'application/pdf', size: 4100000 }
    ],
    'new': []
};

// Activity Logger
function addActivity(type, message, projectName = '', badgeText = '', badgeClass = 'info') {
    const list = document.getElementById('recentActivityList');
    if (!list) return;

    const li = document.createElement('li');
    li.className = 'activity-item new-activity'; // Added class for animation

    let icon = 'sync-alt';
    if (type === 'upload') icon = 'cloud-upload-alt';
    if (type === 'project') icon = 'folder-plus';
    if (type === 'payment') icon = 'file-invoice-dollar';
    if (type === 'message') icon = 'comment-dots';
    if (type === 'visit') icon = 'calendar-check';

    li.innerHTML = `
        <div class="activity-icon-wrapper ${type}">
            <i class="fas fa-${icon}"></i>
        </div>
        <div class="activity-details">
            <div class="activity-header">
                <p class="activity-text">${message}</p>
                ${badgeText ? `<span class="activity-badge ${badgeClass}">${badgeText}</span>` : ''}
            </div>
            <div class="activity-meta">
                <span class="activity-time"><i class="far fa-clock"></i> الآن</span>
                ${projectName ? `<span class="activity-project"><i class="fas fa-briefcase"></i> ${projectName}</span>` : ''}
            </div>
        </div>
        <div class="activity-actions">
            <button class="btn-icon-sm" title="عرض التفاصيل"><i class="fas fa-chevron-left"></i></button>
        </div>
    `;

    list.prepend(li);

    // Limit to 5 items
    if (list.children.length > 5) {
        list.lastElementChild.remove();
    }
}

// Dynamic Activity Simulation
function startDynamicActivities() {
    const activities = [
        { type: 'update', message: 'تم تحديث حالة التوريد لمشروع <strong>فيلا الياسمين</strong>', project: 'فيلا الياسمين', badge: 'تحديث', class: 'progress' },
        { type: 'payment', message: 'تم استلام دفعة جديدة للفاتورة <strong>#INV-2024-089</strong>', project: 'مجمع النرجس', badge: 'مكتمل', class: 'success' },
        { type: 'message', message: 'رسالة جديدة من المهندس المشرف على الموقع', project: 'برج العليا', badge: 'رسالة', class: 'info' },
        { type: 'upload', message: 'تمت الموافقة على المخططات الإنشائية المرفوعة', project: 'فيلا الياسمين', badge: 'موافق عليه', class: 'success' },
        { type: 'visit', message: 'تم تأكيد موعد الزيارة الميدانية غداً', project: 'مجمع النرجس', badge: 'موعد مؤكد', class: 'warning' },
        { type: 'project', message: 'تم الانتهاء من مرحلة تركيب الألمنيوم بالكامل', project: 'برج العليا', badge: 'إنجاز', class: 'success' }
    ];

    setInterval(() => {
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        addActivity(randomActivity.type, randomActivity.message, randomActivity.project, randomActivity.badge, randomActivity.class);
    }, 60000); // Every 60 seconds
}

// Initialize dynamic activities
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('recentActivityList')) {
        startDynamicActivities();
    }
});


// Form Handlers
function handlePriceOffer(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    btn.disabled = true;

    setTimeout(() => {
        closeModal('priceOfferModal');
        showToast('تم إرسال طلب عرض السعر بنجاح! سيتواصل معك فريقنا قريباً.', 'success');
        addActivity('message', 'تم إرسال طلب عرض سعر جديد', '', 'قيد المراجعة', 'info');
        btn.innerHTML = originalText;
        btn.disabled = false;
        event.target.reset();
    }, 2000);
}

function handleUploadDoc(event) {
    event.preventDefault();
    const form = event.target;
    const projectSelect = form.querySelector('select');
    const projectId = projectSelect.value;
    const projectTitle = projectSelect.options[projectSelect.selectedIndex].text;
    const fileInput = document.getElementById('fileInput');
    const files = fileInput.files;

    if (files.length === 0) {
        showToast('الرجاء اختيار ملفات للرفع', 'warning');
        return;
    }

    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الرفع...';
    btn.disabled = true;

    setTimeout(() => {
        Array.from(files).forEach(file => {
            const fileUrl = URL.createObjectURL(file);

            if (file.type.startsWith('image/')) {
                // Save to project gallery ONLY
                if (projectGalleries[projectId]) {
                    projectGalleries[projectId].push({
                        name: file.name,
                        url: fileUrl
                    });
                }
            } else {
                // Save to global documents section
                addDocumentToUI(file, fileUrl);

                // Save to project documents ALSO
                if (projectDocuments[projectId]) {
                    projectDocuments[projectId].push({
                        name: file.name,
                        url: fileUrl,
                        type: file.type,
                        size: file.size
                    });
                }
            }
        });

        closeModal('uploadDocModal');
        showToast('تم رفع ومعالجة الملفات بنجاح!', 'success');
        addActivity('upload', `تم رفع ${files.length} ملفات جديدة`, projectTitle, 'مكتمل', 'success');
        btn.innerHTML = originalText;
        btn.disabled = false;
        form.reset();
        const fileList = document.getElementById('fileList');
        if (fileList) fileList.innerHTML = '';
    }, 2000);
}

function addDocumentToUI(file, url) {
    const grid = document.getElementById('documentsGrid');
    if (!grid) return;

    const docCard = document.createElement('div');
    docCard.className = 'doc-card';

    let iconClass = 'fa-file-alt';
    let typeLabel = 'DOC';
    if (file.type.includes('pdf')) { iconClass = 'fa-file-pdf'; typeLabel = 'PDF'; }
    else if (file.type.includes('word')) { iconClass = 'fa-file-word'; typeLabel = 'WORD'; }
    else if (file.type.includes('excel') || file.type.includes('sheet')) { iconClass = 'fa-file-excel'; typeLabel = 'EXCEL'; }

    docCard.innerHTML = `
        <div class="doc-icon ${typeLabel.toLowerCase()}" onclick="window.open('${url}', '_blank')" style="cursor: pointer;" title="فتح الملف">
            <i class="fas ${iconClass}"></i>
        </div>
        <div class="doc-info" onclick="window.open('${url}', '_blank')" style="cursor: pointer;" title="فتح الملف">
            <h4>${file.name}</h4>
            <p>${typeLabel} • ${(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            <span class="doc-date">الآن</span>
        </div>
        <div class="doc-actions">
            <button class="btn-icon" onclick="window.open('${url}', '_blank')" title="عرض"><i class="fas fa-eye"></i></button>
            <a href="${url}" download="${file.name}" class="btn-icon" title="تحميل"><i class="fas fa-download"></i></a>
            <button class="btn-icon delete-btn" onclick="removeDocument(this)" title="حذف"><i class="fas fa-trash-alt"></i></button>
        </div>
    `;


    grid.prepend(docCard);
}

function removeDocument(btn) {
    if (confirm('هل أنت متأكد من حذف هذا المستند؟')) {
        const card = btn.closest('.doc-card');
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => {
            card.remove();
            showToast('تم حذف المستند بنجاح', 'info');
        }, 300);
    }
}


function handleBookVisit(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التأكيد...';
    btn.disabled = true;

    setTimeout(() => {
        closeModal('bookVisitModal');
        showToast('تم حجز موعد الزيارة بنجاح! ستصلك رسالة تأكيد قريباً.', 'success');
        addActivity('visit', 'تم حجز موعد زيارة ميدانية جديدة', '', 'بانتظار التأكيد', 'warning');
        btn.innerHTML = originalText;
        btn.disabled = false;
        event.target.reset();
    }, 2000);
}

// Upload Logic (Drag & Drop)
function initUploadLogic() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const fileList = document.getElementById('fileList');

    if (!dropZone || !fileInput) return;

    dropZone.onclick = () => fileInput.click();

    fileInput.onchange = () => {
        handleFiles(fileInput.files);
    };

    dropZone.ondragover = (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    };

    dropZone.ondragleave = () => {
        dropZone.classList.remove('dragover');
    };

    dropZone.ondrop = (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    };

    function handleFiles(files) {
        if (!fileList) return;
        fileList.innerHTML = '';
        Array.from(files).forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <i class="fas fa-file"></i>
                <span>${file.name} (${(file.size / 1024).toFixed(1)} KB)</span>
                <i class="fas fa-times remove-file" onclick="this.parentElement.remove()"></i>
            `;
            fileList.appendChild(fileItem);
        });
    }
}

// Invoice Functions
function viewInvoice(invoiceId) {
    const modal = document.getElementById('invoiceModal');
    if (!modal) return;

    // Find the row in the table to get real data
    const rows = document.querySelectorAll('.data-table tbody tr');
    let rowData = null;
    rows.forEach(row => {
        if (row.cells[0].textContent === invoiceId) {
            rowData = {
                id: invoiceId,
                project: row.cells[1].textContent,
                date: row.cells[2].textContent,
                total: row.cells[3].textContent
            };
        }
    });

    if (!rowData) return;

    // Populate Modal
    document.getElementById('inv-id').textContent = rowData.id;
    document.getElementById('inv-date').textContent = rowData.date;
    document.getElementById('inv-project').textContent = rowData.project;

    // Calculate amounts
    const totalVal = parseFloat(rowData.total.replace(/[^0-9.]/g, ''));
    const subtotal = (totalVal / 1.15).toFixed(2);
    const tax = (totalVal - subtotal).toFixed(2);

    document.getElementById('inv-subtotal').textContent = subtotal + ' ر.س';
    document.getElementById('inv-tax').textContent = tax + ' ر.س';
    document.getElementById('inv-total').textContent = rowData.total;

    // Add sample items
    const itemsBody = document.getElementById('invoice-items');
    itemsBody.innerHTML = `
        <tr>
            <td>أعمال توريد وتركيب (حسب العقد المبرم)</td>
            <td>1</td>
            <td>${subtotal} ر.س</td>
            <td>${subtotal} ر.س</td>
        </tr>
    `;

    // Generate Real QR Code using API
    const verifyUrl = `https://kawase.sa/verify/invoice/${rowData.id}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(verifyUrl)}&bgcolor=ffffff`;
    const qrContainer = document.getElementById('invoiceQR');
    if (qrContainer) {
        qrContainer.innerHTML = `<img src="${qrUrl}" alt="QR Code" style="width: 100px; height: 100px; display: block;">`;
    }

    modal.style.display = 'flex';
    showToast(`تم تجهيز عرض الفاتورة ${invoiceId}`, 'info');
}

function downloadInvoice(invoiceId) {
    showToast(`جاري تجهيز نسخة PDF للفاتورة ${invoiceId}...`, 'success');
    // In a real app, this would call a PDF generation service
    // For now, we'll trigger the print dialog which allows "Save as PDF"
    viewInvoice(invoiceId);
    setTimeout(() => {
        printInvoice();
    }, 1000);
}

function printInvoice() {
    window.print();
}

// Document Functions
function viewDocument(docName) {
    const modal = document.getElementById('documentModal');
    if (!modal) return;

    // Populate Modal with Data
    document.getElementById('preview-doc-title').textContent = docName;
    document.getElementById('preview-doc-date').textContent = new Date().toLocaleDateString('ar-SA');
    document.getElementById('preview-doc-ref').textContent = 'REF-' + Math.floor(Math.random() * 1000000);

    // Try to find project name from context or use a default
    let projectName = 'مشروع عام';
    if (docName.includes('الياسمين')) projectName = 'فيلا الياسمين';
    if (docName.includes('النرجس')) projectName = 'مجمع النرجس';
    if (docName.includes('العليا')) projectName = 'برج العليا';

    document.getElementById('preview-doc-project').textContent = projectName;

    // Set Document Type Label
    const typeLabel = document.getElementById('doc-type-label');
    if (docName.includes('عقد')) typeLabel.textContent = 'عقد قانوني';
    else if (docName.includes('مخطط')) typeLabel.textContent = 'مخطط هندسي';
    else if (docName.includes('تقرير')) typeLabel.textContent = 'تقرير فني';
    else typeLabel.textContent = 'مستند رسمي';

    modal.style.display = 'flex';

    // Generate QR Code for Document
    const refId = document.getElementById('preview-doc-ref').textContent;
    const verifyUrl = `https://kawase.sa/verify/doc/${refId}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=${encodeURIComponent(verifyUrl)}&bgcolor=ffffff`;
    const qrContainer = document.getElementById('docQR');
    if (qrContainer) {
        qrContainer.innerHTML = `<img src="${qrUrl}" alt="QR Code" style="width: 80px; height: 80px; display: block;">`;
    }

    showToast(`تم تجهيز عرض المستند: ${docName}`, 'info');
}

function downloadDocument(docName) {
    showToast(`جاري تجهيز نسخة PDF للمستند: ${docName}...`, 'success');
    viewDocument(docName);
    setTimeout(() => {
        window.print();
    }, 1000);
}

// Toast Notification System
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'warning') icon = 'exclamation-triangle';
    if (type === 'error') icon = 'times-circle';

    toast.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;

    // Add to container
    toastContainer.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Notification System
const notifications = [
    {
        id: 1,
        type: 'success',
        icon: 'fa-check-circle',
        message: 'تم استلام دفعة جديدة لمشروع فيلا الياسمين',
        time: 'منذ 15 دقيقة',
        read: false
    },
    {
        id: 2,
        type: 'info',
        icon: 'fa-file-alt',
        message: 'تم تحديث المخططات الهندسية لمجمع النرجس',
        time: 'منذ ساعتين',
        read: false
    },
    {
        id: 3,
        type: 'warning',
        icon: 'fa-clock',
        message: 'موعد زيارة الموقع غداً الساعة 9:00 صباحاً',
        time: 'منذ 5 ساعات',
        read: false
    },
    {
        id: 4,
        type: 'danger',
        icon: 'fa-exclamation-triangle',
        message: 'تنبيه: تأخر توريد مواد العزل لمشروع العليا',
        time: 'أمس',
        read: true
    }
];

function renderNotifications() {
    const list = document.getElementById('notificationList');
    const badge = document.querySelector('.badge-count');
    if (!list) return;

    list.innerHTML = '';
    let unreadCount = 0;

    notifications.forEach(notif => {
        if (!notif.read) unreadCount++;

        const item = document.createElement('div');
        item.className = `notification-item ${notif.read ? '' : 'unread'}`;
        item.innerHTML = `
            <div class="notif-icon ${notif.type}">
                <i class="fas ${notif.icon}"></i>
            </div>
            <div class="notif-content">
                <p>${notif.message}</p>
                <span class="notif-time">${notif.time}</span>
            </div>
        `;
        list.appendChild(item);
    });

    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

function markAllRead() {
    notifications.forEach(n => n.read = true);
    renderNotifications();
    showToast('تم تحديد جميع الإشعارات كمقروءة', 'success');
}

// Close notifications when clicking outside
window.addEventListener('click', (e) => {
    const dropdown = document.getElementById('notificationDropdown');
    const btn = document.getElementById('notificationBtn');

    if (dropdown && btn && !dropdown.contains(e.target) && !btn.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

// Initialize Notifications
document.addEventListener('DOMContentLoaded', () => {
    renderNotifications();
});

function openAllNotificationsModal(e) {
    if (e) e.preventDefault();
    const modal = document.getElementById('allNotificationsModal');
    const container = document.getElementById('allNotificationsContainer');

    if (modal && container) {
        container.innerHTML = '';

        notifications.forEach(notif => {
            const item = document.createElement('div');
            item.className = `notification-item ${notif.read ? '' : 'unread'}`;
            item.innerHTML = `
                <div class="notif-icon ${notif.type}">
                    <i class="fas ${notif.icon}"></i>
                </div>
                <div class="notif-content">
                    <p>${notif.message}</p>
                    <span class="notif-time">${notif.time}</span>
                </div>
            `;
            container.appendChild(item);
        });

        modal.style.display = 'flex';
        // Close dropdown if open
        const dropdown = document.getElementById('notificationDropdown');
        if (dropdown) dropdown.classList.remove('active');
    }
}

// Chat System
const chatData = {
    'manager': {
        name: 'مدير المشروع',
        role: 'إدارة المشاريع',
        avatar: 'https://ui-avatars.com/api/?name=Manager&background=0D8ABC&color=fff',
        messages: [
            { type: 'received', text: 'السلام عليكم، كيف حالك يا عبدالرحمن؟', time: '10:00 ص' },
            { type: 'sent', text: 'وعليكم السلام، الحمد لله بخير. كيف العمل؟', time: '10:05 ص' },
            { type: 'received', text: 'العمل يسير بشكل جيد في فيلا الياسمين.', time: '10:10 ص' },
            { type: 'received', text: 'واجهنا مشكلة بسيطة في التوريد لكن تم حلها.', time: '10:11 ص' },
            { type: 'sent', text: 'ممتاز، ما هي المشكلة بالضبط؟', time: '10:15 ص' },
            { type: 'received', text: 'تأخير في وصول السيراميك، لكن المورد وعد بالتسليم غداً.', time: '10:20 ص' },
            { type: 'sent', text: 'جيد، تأكد من مطابقة المواصفات عند الاستلام.', time: '10:22 ص' },
            { type: 'received', text: 'بالتأكيد، المهندس المشرف سيكون متواجداً.', time: '10:25 ص' },
            { type: 'sent', text: 'ماذا عن أعمال الكهرباء؟', time: '10:30 ص' },
            { type: 'received', text: 'بدأنا في التمديدات الأولية للدور الأرضي.', time: '10:35 ص' },
            { type: 'received', text: 'نحتاج لاعتماد توزيع الأفياش في المطبخ.', time: '10:36 ص' },
            { type: 'sent', text: 'سأمر عليكم غداً لمراجعتها.', time: '10:40 ص' },
            { type: 'received', text: 'تمام، ننتظرك.', time: '10:45 ص' },
            { type: 'received', text: 'بالمناسبة، هل تم تحويل دفعة المقاول؟', time: '11:00 ص' },
            { type: 'sent', text: 'نعم، تم التحويل صباح اليوم.', time: '11:05 ص' },
            { type: 'received', text: 'شكراً لك، هذا سيساعد في تسريع العمل.', time: '11:10 ص' },
            { type: 'received', text: 'أرفقت لك صوراً حديثة للموقع.', time: '11:15 ص' },
            { type: 'received', text: 'الواجهة الخارجية بدأت تظهر ملامحها.', time: '11:16 ص' },
            { type: 'sent', text: 'الله يعطيكم العافية، شغل نظيف.', time: '11:20 ص' },
            { type: 'received', text: 'الله يعافيك، سنوافيك بتقرير نهاية الأسبوع.', time: '11:25 ص' }
        ]
    },
    'architect': {
        name: 'المهندس المعماري',
        role: 'التصميم الهندسي',
        avatar: 'https://ui-avatars.com/api/?name=Architect&background=EB4D4B&color=fff',
        messages: [
            { type: 'received', text: 'مرحباً، بخصوص تعديلات الواجهة.', time: '09:00 ص' },
            { type: 'sent', text: 'أهلاً مهندس، هل انتهيت منها؟', time: '09:15 ص' },
            { type: 'received', text: 'نعم، قمت بتغيير لون الحجر كما طلبت.', time: '09:30 ص' },
            { type: 'received', text: 'أيضاً قمت بتوسيع النوافذ في الصالة.', time: '09:35 ص' },
            { type: 'sent', text: 'ممتاز، هل يمكنني رؤية التصميم الجديد؟', time: '09:40 ص' },
            { type: 'received', text: 'سأرسل لك ملف PDF الآن.', time: '09:45 ص' },
            { type: 'received', text: 'تم الإرسال، أرجو الاطلاع وإبداء الرأي.', time: '09:46 ص' },
            { type: 'sent', text: 'جاري التحميل...', time: '09:50 ص' },
            { type: 'sent', text: 'التصميم جميل جداً، لكن المدخل يحتاج إضاءة أكثر.', time: '10:00 ص' },
            { type: 'received', text: 'ملاحظة في محلها، سأضيف وحدات إنارة مخفية.', time: '10:15 ص' },
            { type: 'sent', text: 'وماذا عن السور الخارجي؟', time: '10:20 ص' },
            { type: 'received', text: 'صممته ليكون متماشياً مع الطراز الحديث للفيلا.', time: '10:30 ص' },
            { type: 'received', text: 'استخدمت تيوبات حديد مع خرسانة.', time: '10:35 ص' },
            { type: 'sent', text: 'هل هذا سيزيد التكلفة كثيراً؟', time: '10:40 ص' },
            { type: 'received', text: 'لا، التكلفة ضمن الميزانية المرصودة.', time: '10:45 ص' },
            { type: 'sent', text: 'جيد، اعتمد التصميم.', time: '10:50 ص' },
            { type: 'received', text: 'سأقوم بإعداد المخططات التنفيذية.', time: '11:00 ص' },
            { type: 'received', text: 'ستكون جاهزة خلال يومين.', time: '11:05 ص' },
            { type: 'sent', text: 'شكراً لك مهندس.', time: '11:10 ص' },
            { type: 'received', text: 'العفو، بالتوفيق.', time: '11:15 ص' }
        ]
    },
    'accountant': {
        name: 'قسم الحسابات',
        role: 'الإدارة المالية',
        avatar: 'https://ui-avatars.com/api/?name=Accountant&background=27ae60&color=fff',
        messages: [
            { type: 'received', text: 'صباح الخير، كشف الحساب جاهز.', time: '08:00 ص' },
            { type: 'sent', text: 'صباح النور، أرسله لي لو سمحت.', time: '08:15 ص' },
            { type: 'received', text: 'تم الإرسال على البريد الإلكتروني.', time: '08:20 ص' },
            { type: 'sent', text: 'وصلني، شكراً.', time: '08:30 ص' },
            { type: 'sent', text: 'لاحظت زيادة في بند المواد الصحية.', time: '08:45 ص' },
            { type: 'received', text: 'نعم، بسبب شراء أطقم حمامات إيطالية.', time: '09:00 ص' },
            { type: 'received', text: 'هذا كان بطلب من المهندس المعماري.', time: '09:05 ص' },
            { type: 'sent', text: 'آه، تذكرت. لا بأس.', time: '09:10 ص' },
            { type: 'received', text: 'هل نعتمد صرف الدفعة الثالثة للمقاول؟', time: '09:30 ص' },
            { type: 'sent', text: 'هل أنهى أعمال اللياسة؟', time: '09:40 ص' },
            { type: 'received', text: 'حسب تقرير المهندس، نعم انتهى.', time: '09:45 ص' },
            { type: 'sent', text: 'إذاً توكل على الله واصرف الدفعة.', time: '10:00 ص' },
            { type: 'received', text: 'سيتم تحويل المبلغ غداً.', time: '10:15 ص' },
            { type: 'received', text: 'نحتاج توقيعك على الشيك.', time: '10:20 ص' },
            { type: 'sent', text: 'سأمر المكتب ظهراً.', time: '10:30 ص' },
            { type: 'received', text: 'بانتظارك.', time: '10:35 ص' },
            { type: 'received', text: 'هناك فاتورة كهرباء متأخرة للموقع.', time: '11:00 ص' },
            { type: 'sent', text: 'كم المبلغ؟', time: '11:05 ص' },
            { type: 'received', text: '450 ريال.', time: '11:10 ص' },
            { type: 'sent', text: 'سددها وسجلها عهدة.', time: '11:15 ص' }
        ]
    },
    'support': {
        name: 'الدعم الفني',
        role: 'خدمة العملاء',
        avatar: 'https://ui-avatars.com/api/?name=Support&background=6366f1&color=fff',
        messages: [
            { type: 'received', text: 'مرحباً بك في كواسر الرياض.', time: '08:00 ص' },
            { type: 'received', text: 'كيف يمكننا مساعدتك اليوم؟', time: '08:01 ص' },
            { type: 'sent', text: 'عندي مشكلة في الدخول للتطبيق.', time: '08:10 ص' },
            { type: 'received', text: 'ما هي رسالة الخطأ التي تظهر لك؟', time: '08:15 ص' },
            { type: 'sent', text: 'يقول كلمة المرور غير صحيحة.', time: '08:20 ص' },
            { type: 'received', text: 'هل جربت استعادة كلمة المرور؟', time: '08:25 ص' },
            { type: 'sent', text: 'نعم، لكن لم يصلني الكود.', time: '08:30 ص' },
            { type: 'received', text: 'تأكد من رقم الجوال المسجل لدينا.', time: '08:35 ص' },
            { type: 'sent', text: 'رقمي هو 0501234567.', time: '08:40 ص' },
            { type: 'received', text: 'الرقم صحيح. سأقوم بإرسال الكود يدوياً.', time: '08:45 ص' },
            { type: 'received', text: 'هل وصلك الآن؟', time: '08:50 ص' },
            { type: 'sent', text: 'نعم وصل، شكراً.', time: '08:55 ص' },
            { type: 'received', text: 'ممتاز. هل هناك شيء آخر؟', time: '09:00 ص' },
            { type: 'sent', text: 'أريد الاستفسار عن طريقة رفع المستندات.', time: '09:10 ص' },
            { type: 'received', text: 'يمكنك ذلك من خلال قسم "المستندات" في القائمة.', time: '09:15 ص' },
            { type: 'received', text: 'اضغط على زر "رفع مستند" واختر الملف.', time: '09:16 ص' },
            { type: 'sent', text: 'هل يقبل ملفات PDF؟', time: '09:20 ص' },
            { type: 'received', text: 'نعم، يقبل PDF و الصور.', time: '09:25 ص' },
            { type: 'sent', text: 'شكراً جزيلاً.', time: '09:30 ص' },
            { type: 'received', text: 'العفو، نحن في الخدمة.', time: '09:35 ص' }
        ]
    },
    'designer': {
        name: 'مصممة الديكور',
        role: 'التصميم الداخلي',
        avatar: 'https://ui-avatars.com/api/?name=Designer&background=e91e63&color=fff',
        messages: [
            { type: 'received', text: 'مرحباً، هل اطلعت على مقترحات الأثاث؟', time: '10:00 ص' },
            { type: 'sent', text: 'نعم، أعجبني الطراز المودرن للصالة.', time: '10:15 ص' },
            { type: 'received', text: 'ممتاز! سأبدأ في إعداد قائمة الموردين.', time: '10:20 ص' },
            { type: 'received', text: 'بخصوص ألوان غرف النوم، هل تفضل الهادئة أم الجريئة؟', time: '10:25 ص' },
            { type: 'sent', text: 'أفضل الألوان الهادئة والحيادية.', time: '10:30 ص' },
            { type: 'received', text: 'تمام، سأعتمد درجات البيج والرمادي الفاتح.', time: '10:35 ص' },
            { type: 'received', text: 'هل تحتاج لتصميم خاص لغرفة المكتب؟', time: '10:40 ص' },
            { type: 'sent', text: 'نعم، أريدها عملية وبإضاءة جيدة.', time: '10:45 ص' },
            { type: 'received', text: 'سأقترح عليك استخدام الخشب الطبيعي مع إضاءة مسارية.', time: '10:50 ص' },
            { type: 'sent', text: 'فكرة ممتازة.', time: '10:55 ص' },
            { type: 'received', text: 'ما رأيك في إضافة نباتات داخلية؟', time: '11:00 ص' },
            { type: 'sent', text: 'لا مانع، تعطي حيوية للمكان.', time: '11:05 ص' },
            { type: 'received', text: 'سأرسل لك صوراً لأحواض زرع مودرن.', time: '11:10 ص' },
            { type: 'received', text: 'تم الإرسال.', time: '11:15 ص' },
            { type: 'sent', text: 'جميلة جداً، اعتمديها.', time: '11:20 ص' }
        ]
    },
    'supervisor': {
        name: 'مشرف الموقع',
        role: 'الإشراف الميداني',
        avatar: 'https://ui-avatars.com/api/?name=Supervisor&background=f39c12&color=fff',
        messages: [
            { type: 'received', text: 'السلام عليكم، تم استلام شحنة الحديد.', time: '08:00 ص' },
            { type: 'sent', text: 'وعليكم السلام، هل الكمية مطابقة؟', time: '08:10 ص' },
            { type: 'received', text: 'نعم، وتم تخزينها في المكان المخصص.', time: '08:15 ص' },
            { type: 'received', text: 'العمال بدأوا في تجهيز القواعد.', time: '08:30 ص' },
            { type: 'sent', text: 'كيف حال الطقس عندكم؟', time: '08:35 ص' },
            { type: 'received', text: 'الجو مشمس ومناسب للعمل.', time: '08:40 ص' },
            { type: 'received', text: 'نحتاج لتوفير مياه للشرب للعمال.', time: '09:00 ص' },
            { type: 'sent', text: 'سأكلم المورد يرسل لكم وايت ماء.', time: '09:05 ص' },
            { type: 'received', text: 'شكراً لك. أيضاً نحتاج لزيارة المهندس الإنشائي.', time: '09:15 ص' },
            { type: 'sent', text: 'لماذا؟ هل هناك مشكلة؟', time: '09:20 ص' },
            { type: 'received', text: 'للاستلام قبل الصب، للتأكد من التسليح.', time: '09:25 ص' },
            { type: 'sent', text: 'سأنسق معه ليحضر غداً.', time: '09:30 ص' },
            { type: 'received', text: 'تمام، سنكون جاهزين.', time: '09:35 ص' },
            { type: 'received', text: 'أرسلت لك تقرير الحضور والانصراف.', time: '04:00 م' }
        ]
    },
    'legal': {
        name: 'المستشار القانوني',
        role: 'الشؤون القانونية',
        avatar: 'https://ui-avatars.com/api/?name=Legal&background=34495e&color=fff',
        messages: [
            { type: 'received', text: 'تمت مراجعة عقد الباطن الجديد.', time: 'أمس' },
            { type: 'sent', text: 'هل هناك ملاحظات جوهرية؟', time: 'أمس' },
            { type: 'received', text: 'فقط بند الغرامات يحتاج لتوضيح أكثر.', time: 'أمس' },
            { type: 'received', text: 'اقترحت تعديل الصياغة لحفظ حقوقك.', time: 'أمس' },
            { type: 'sent', text: 'ما هو التعديل المقترح؟', time: 'أمس' },
            { type: 'received', text: 'تحديد نسبة الغرامة بـ 10% كحد أقصى.', time: 'أمس' },
            { type: 'sent', text: 'موافق، عدلها وأرسلها للتوقيع.', time: 'أمس' },
            { type: 'received', text: 'جاري التعديل...', time: 'أمس' },
            { type: 'received', text: 'تم إرسال النسخة النهائية.', time: 'أمس' },
            { type: 'sent', text: 'شكراً لك.', time: 'أمس' },
            { type: 'received', text: 'بخصوص رخصة البناء، هل تم تجديدها؟', time: 'اليوم' },
            { type: 'sent', text: 'نعم، جددتها الأسبوع الماضي.', time: 'اليوم' },
            { type: 'received', text: 'ممتاز، أرسل لي صورة منها للملف.', time: 'اليوم' }
        ]
    },
    'supplier': {
        name: 'مورد الرخام',
        role: 'التوريد',
        avatar: 'https://ui-avatars.com/api/?name=Supplier&background=795548&color=fff',
        messages: [
            { type: 'received', text: 'عينات الرخام التركي وصلت المعرض.', time: 'السبت' },
            { type: 'sent', text: 'سأمر عليكم اليوم للاختيار.', time: 'السبت' },
            { type: 'received', text: 'حياك الله، ننتظرك.', time: 'السبت' },
            { type: 'received', text: 'وصلت دفعة جديدة من الجرانيت أيضاً.', time: 'السبت' },
            { type: 'sent', text: 'هل الأسعار تغيرت؟', time: 'السبت' },
            { type: 'received', text: 'نفس الأسعار القديمة لعملائنا.', time: 'السبت' },
            { type: 'sent', text: 'جيد. احجز لي 100 متر كريم مارفل.', time: 'الأحد' },
            { type: 'received', text: 'تم الحجز. متى موعد التوريد؟', time: 'الأحد' },
            { type: 'sent', text: 'بعد أسبوعين إن شاء الله.', time: 'الأحد' },
            { type: 'received', text: 'على خير. نحتاج دفعة مقدمة 50%.', time: 'الأحد' },
            { type: 'sent', text: 'سأحولها غداً.', time: 'الأحد' },
            { type: 'received', text: 'وصل التحويل، شكراً لك.', time: 'الاثنين' },
            { type: 'received', text: 'سأرسل لك الفاتورة الإلكترونية.', time: 'الاثنين' }
        ]
    }
};

function openMessageDetails(userId) {
    const user = chatData[userId];
    if (!user) return;

    // Update Header
    document.getElementById('chat-user-name').textContent = user.name;
    document.getElementById('chat-user-role').textContent = user.role;
    document.getElementById('chat-avatar-img').src = user.avatar;

    // Populate Messages
    const chatBody = document.getElementById('chat-body');
    chatBody.innerHTML = '';

    user.messages.forEach(msg => {
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${msg.type}`;
        bubble.innerHTML = `
            ${msg.text}
            <span class="msg-time">${msg.time}</span>
        `;
        chatBody.appendChild(bubble);
    });

    // Switch View
    // Hide all views
    document.querySelectorAll('.dashboard-view').forEach(v => v.style.display = 'none');
    // Show details view
    document.getElementById('view-message-details').style.display = 'block';

    // Scroll to bottom
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();

    if (text) {
        const chatBody = document.getElementById('chat-body');
        const bubble = document.createElement('div');
        bubble.className = 'message-bubble sent';
        bubble.innerHTML = `
            ${text}
            <span class="msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        chatBody.appendChild(bubble);
        input.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;

        // AI Response Logic
        setTimeout(() => {
            const reply = document.createElement('div');
            reply.className = 'message-bubble received';

            let responseText = '';
            const lowerText = text.toLowerCase();

            // Advanced AI Response Logic
            responseText = getAIResponse(text);

            reply.innerHTML = `
                ${responseText}
                <span class="msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            `;
            chatBody.appendChild(reply);
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 1500);
    }
}

// Allow Enter key to send
document.getElementById('chat-input')?.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Call System
let callTimerInterval;
let callSeconds = 0;

function startCall(type) {
    const modal = document.getElementById('callModal');
    const name = document.getElementById('chat-user-name').textContent;
    const avatar = document.getElementById('chat-avatar-img').src;

    document.getElementById('callName').textContent = name;
    document.getElementById('callAvatar').src = avatar;
    document.getElementById('callType').textContent = type === 'video' ? 'مكالمة فيديو' : 'مكالمة صوتية';

    // Reset UI
    document.getElementById('videoContainer').style.display = type === 'video' ? 'block' : 'none';
    document.querySelector('.call-avatar-container').style.display = type === 'video' ? 'none' : 'block';

    modal.style.display = 'flex';

    // Simulate connection
    setTimeout(() => {
        document.querySelector('.call-status').textContent = 'متصل';
        startTimer();
    }, 2000);
}

function startTimer() {
    callSeconds = 0;
    const timerEl = document.getElementById('callTimer');
    clearInterval(callTimerInterval);

    callTimerInterval = setInterval(() => {
        callSeconds++;
        const mins = Math.floor(callSeconds / 60).toString().padStart(2, '0');
        const secs = (callSeconds % 60).toString().padStart(2, '0');
        timerEl.textContent = `${mins}:${secs}`;
    }, 1000);
}

function endCall() {
    clearInterval(callTimerInterval);
    const modal = document.getElementById('callModal');
    modal.style.display = 'none';
    document.querySelector('.call-status').textContent = 'جاري الاتصال...';
    document.getElementById('callTimer').textContent = '00:00';

    // Add system message to chat
    const chatBody = document.getElementById('chat-body');
    const sysMsg = document.createElement('div');
    sysMsg.style.textAlign = 'center';
    sysMsg.style.fontSize = '0.8rem';
    sysMsg.style.color = '#94a3b8';
    sysMsg.style.margin = '10px 0';
    sysMsg.innerHTML = `<i class="fas fa-phone-slash"></i> انتهت المكالمة • ${document.getElementById('callTimer').textContent}`;
    chatBody.appendChild(sysMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function toggleMute(btn) {
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (btn.classList.contains('active')) {
        icon.className = 'fas fa-microphone-slash';
    } else {
        icon.className = 'fas fa-microphone';
    }
}

function toggleSpeaker(btn) {
    btn.classList.toggle('active');
}

// Bind call buttons in chat header
document.addEventListener('DOMContentLoaded', () => {
    const callBtns = document.querySelectorAll('.chat-actions .icon-btn');
    if (callBtns.length >= 2) {
        callBtns[0].onclick = () => startCall('voice'); // Phone icon
        callBtns[1].onclick = () => startCall('video'); // Video icon
    }
});

// Update message counts dynamically
function updateMessageCounts() {
    // Select list items that have onclick containing 'chat.html?user='
    const listItems = document.querySelectorAll('li[onclick*="chat.html?user="]');
    listItems.forEach(item => {
        const onclick = item.getAttribute('onclick');
        const match = onclick.match(/user=([^'"]+)/);
        if (match && match[1]) {
            const userId = match[1];
            const data = chatData[userId];
            if (data && data.messages) {
                const countSpan = item.querySelector('.msg-count');
                if (countSpan) {
                    countSpan.textContent = data.messages.length;
                }
            }
        }
    });
}

// Call on load
document.addEventListener('DOMContentLoaded', () => {
    updateMessageCounts();
});

// Add Support Chat Data
chatData['support'] = {
    name: 'الدعم الفني',
    role: 'خدمة العملاء',
    avatar: 'https://ui-avatars.com/api/?name=Support&background=6366f1&color=fff',
    messages: [
        { type: 'received', text: 'مرحباً بك في كواسر الرياض. كيف يمكننا مساعدتك؟', time: '04:15 م' },
        { type: 'sent', text: 'لدي استفسار بخصوص أنواع العزل المستخدمة.', time: '04:20 م' },
        { type: 'received', text: 'نستخدم أفضل أنواع العزل المائي والحراري المعتمدة. هل تود تفاصيل أكثر؟', time: '04:25 م' }
    ]
};

// Payment System
function openAddCardModal() {
    const modal = document.getElementById('addCardModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function handleAddCard(e) {
    e.preventDefault();

    // Get values (In a real app, send to secure payment gateway)
    const inputs = e.target.querySelectorAll('input');
    const cardName = inputs[0].value;
    const cardNumber = inputs[1].value;
    const expiry = inputs[2].value;

    // Mask card number
    const last4 = cardNumber.slice(-4);

    // Add to list
    const list = document.getElementById('paymentMethodsList');
    const item = document.createElement('div');
    item.className = 'payment-card-item';
    item.innerHTML = `
        <div class="card-icon">
            <i class="fab fa-cc-mastercard" style="color: #eb001b;"></i>
        </div>
        <div class="card-details">
            <h4>Mastercard ending in ${last4}</h4>
            <p>تنتهي في ${expiry}</p>
        </div>
        <button class="btn-icon-sm delete-card" onclick="this.parentElement.remove()"><i class="fas fa-trash"></i></button>
    `;
    list.appendChild(item);

    // Close and reset
    closeModal('addCardModal');
    e.target.reset();
    showToast('تم إضافة البطاقة بنجاح', 'success');
}

// Delete card handler for existing static card
document.querySelectorAll('.delete-card').forEach(btn => {
    btn.onclick = function () {
        if (confirm('هل أنت متأكد من حذف هذه البطاقة؟')) {
            this.parentElement.remove();
            showToast('تم حذف البطاقة', 'success');
        }
    };
});

// Advanced AI Response System
function getAIResponse(message) {
    const text = message.toLowerCase();

    // Greetings & General
    if (text.match(/(مرحبا|السلام|هلا|اهلين|صباح|مساء)/)) {
        return 'أهلاً بك في كواسر الرياض! 🏗️ كيف يمكنني مساعدتك اليوم في مشروعك؟';
    }
    if (text.match(/(شكرا|يعطيك العافية|تسلم|ما قصرت)/)) {
        return 'العفو، هذا واجبنا! نحن هنا لخدمتك دائماً. 🌹';
    }
    if (text.match(/(باي|مع السلامة|الى اللقاء)/)) {
        return 'في حفظ الله! لا تتردد في التواصل معنا في أي وقت.';
    }

    // Project Progress & Status
    if (text.match(/(انجاز|تقدم|وين وصلتو|مراحل|تطورات)/)) {
        return 'العمل يسير وفق الجدول الزمني المخطط له 📊. نحن حالياً في مرحلة التشطيبات النهائية للدور الأرضي، وسيتم البدء في أعمال الدهانات الأسبوع القادم.';
    }
    if (text.match(/(مشكلة|تاخير|عطل|توقف)/)) {
        return 'نعتذر عن أي قلق. واجهنا تحدياً بسيطاً في التوريد وتم حله بالفعل ✅. العمل مستمر ولن يؤثر ذلك على موعد التسليم النهائي.';
    }

    // Financial & Payments
    if (text.match(/(فاتورة|دفع|حساب|مبلغ|تكلفة|سعر|فلوس)/)) {
        return 'بخصوص الأمور المالية 💰، يمكنك الاطلاع على كافة الفواتير والدفعات المستحقة من خلال قسم "الفواتير" في لوحة التحكم. هل تود أن أرسل لك كشف حساب محدث؟';
    }
    if (text.match(/(خصم|تخفيض|غالي)/)) {
        return 'نحن نحرص دائماً على تقديم أفضل جودة بأفضل سعر تنافسي. الأسعار تشمل ضمانات شاملة على المواد والتنفيذ.';
    }

    // Documents & Contracts
    if (text.match(/(عقد|اوراق|مستند|رخصة|مخطط|تصميم)/)) {
        return 'جميع مستندات المشروع بما فيها العقود والمخططات والرخص محفوظة في أرشيفك الرقمي 📂. يمكنك تحميلها في أي وقت من قسم "المستندات".';
    }

    // Technical & Engineering
    if (text.match(/(مواد|اسمنت|حديد|بلك|سيراميك|بوية|دهان)/)) {
        return 'نستخدم مواد مطابقة للمواصفات والمقاييس السعودية (SASO) 🏗️. إذا كان لديك تفضيل لنوع معين، يرجى إبلاغ المهندس المشرف لاعتماده.';
    }
    if (text.match(/(تعديل|تغيير|الغاء|اضافة)/)) {
        return 'يمكننا إجراء التعديلات المطلوبة ✏️. يرجى تزويدنا بالتفاصيل وسيقوم القسم الهندسي بدراسة الأثر على التكلفة والجدول الزمني والرد عليك.';
    }

    // Appointments & Contact
    if (text.match(/(موعد|زيارة|مقابلة|اجتماع|اتصال|رقم)/)) {
        return 'يسعدنا لقاؤك! 🤝 يمكنك حجز موعد زيارة للموقع أو اجتماع في المكتب من خلال التقويم في لوحة التحكم، أو أخبرني بالوقت المناسب لك الآن.';
    }
    if (text.match(/(موقع|لوكيشن|عنوان|مكان)/)) {
        return 'موقعنا الرئيسي: الرياض، طريق الملك فهد. وموقع المشروع الحالي مسجل في بيانات العقد. هل تحتاج لرابط الموقع على الخريطة؟ 📍';
    }

    // Default Fallback
    return 'شكراً لاستفسارك. سأقوم بتحويل هذا السؤال للمختص المسؤول للإجابة عليه بدقة وتفصيل في أقرب وقت ممكن. ⏳';
}

// Emoji System
function toggleEmojiPicker() {
    const picker = document.getElementById('emojiPicker');
    picker.classList.toggle('active');
}

function insertEmoji(emoji) {
    const input = document.getElementById('chat-input');
    input.value += emoji;
    input.focus();
    // toggleEmojiPicker(); // Optional: close after selection
}

// Close emoji picker when clicking outside
document.addEventListener('click', (e) => {
    const picker = document.getElementById('emojiPicker');
    const btn = document.querySelector('.emoji-btn');
    if (picker && picker.classList.contains('active') && !picker.contains(e.target) && !btn.contains(e.target)) {
        picker.classList.remove('active');
    }
});

// Chat Options Logic
function toggleChatOptions() {
    const dropdown = document.getElementById('chatOptionsDropdown');
    dropdown.classList.toggle('active');
}

function clearChat() {
    if (confirm('هل أنت متأكد من مسح جميع الرسائل في هذه المحادثة؟')) {
        document.getElementById('chat-body').innerHTML = '';
        showToast('تم مسح المحادثة بنجاح', 'success');
    }
    toggleChatOptions();
}

function blockUser() {
    if (confirm('هل تريد حظر هذا المستخدم؟ لن تتمكن من استلام رسائل جديدة منه.')) {
        showToast('تم حظر المستخدم', 'warning');
    }
    toggleChatOptions();
}

function reportUser() {
    const reason = prompt('الرجاء ذكر سبب الإبلاغ:');
    if (reason) {
        showToast('تم إرسال البلاغ للإدارة للمراجعة', 'success');
    }
    toggleChatOptions();
}

function exportChat() {
    showToast('جاري تحضير ملف المحادثة للتحميل...', 'info');
    setTimeout(() => {
        showToast('تم تحميل ملف المحادثة (chat_log.txt)', 'success');
    }, 2000);
    toggleChatOptions();
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('chatOptionsDropdown');
    const btn = document.querySelector('.dropdown-wrapper .icon-btn');

    if (dropdown && dropdown.classList.contains('active') && !dropdown.contains(e.target) && !btn.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

// Settings System
function previewProfilePhoto(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            document.getElementById('settingsAvatarPreview').src = e.target.result;
        }

        reader.readAsDataURL(input.files[0]);
    }
}

function saveSettings(e) {
    e.preventDefault();

    // Get values
    const name = document.getElementById('settingsName').value;
    const email = document.getElementById('settingsEmail').value;
    const phone = document.getElementById('settingsPhone').value;
    const currentPass = document.getElementById('settingsCurrentPass').value;
    const newPass = document.getElementById('settingsNewPass').value;
    const avatarSrc = document.getElementById('settingsAvatarPreview').src;

    // Validation (Basic)
    if (!name || !email || !phone) {
        showToast('الرجاء تعبئة جميع الحقول الأساسية', 'danger');
        return;
    }

    if (newPass && !currentPass) {
        showToast('الرجاء إدخال كلمة المرور الحالية لتغيير كلمة المرور', 'warning');
        return;
    }

    // Update UI
    const sidebarName = document.getElementById('sidebarName');
    const sidebarAvatar = document.getElementById('sidebarAvatar');

    if (sidebarName) sidebarName.textContent = name;
    if (sidebarAvatar) sidebarAvatar.src = avatarSrc;

    // Update Header Avatar if exists
    const headerAvatar = document.querySelector('.header-profile img');
    if (headerAvatar) headerAvatar.src = avatarSrc;

    // Simulate API Call
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'جاري الحفظ...';
    btn.disabled = true;

    setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        showToast('تم حفظ التغييرات بنجاح!', 'success');

        // Clear password fields
        document.getElementById('settingsCurrentPass').value = '';
        document.getElementById('settingsNewPass').value = '';
    }, 1500);
}

// Settings Tab System
function switchSettingsTab(tabId) {
    // Hide all contents
    document.querySelectorAll('.settings-tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Deactivate all tabs
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Activate selected
    document.getElementById('tab-' + tabId).classList.add('active');

    // Find the button that triggered this (simplified logic)
    const buttons = document.querySelectorAll('.settings-tab');
    if (tabId === 'general') buttons[0].classList.add('active');
    if (tabId === 'security') buttons[1].classList.add('active');
    if (tabId === 'notifications') buttons[2].classList.add('active');
    if (tabId === 'billing') buttons[3].classList.add('active');
}

// Chat Filter Logic
function filterChatList(query) {
    const list = document.getElementById('chatList');
    const items = list.getElementsByClassName('chat-item');
    const filter = query.toLowerCase();
    let hasResults = false;

    for (let i = 0; i < items.length; i++) {
        const name = items[i].getElementsByClassName('chat-item-name')[0];
        const txtValue = name.textContent || name.innerText;
        if (txtValue.toLowerCase().indexOf(filter) > -1) {
            items[i].style.display = "";
            hasResults = true;
        } else {
            items[i].style.display = "none";
        }
    }

    // Show no results message
    let noResults = document.getElementById('no-chat-results');
    if (!hasResults) {
        if (!noResults) {
            noResults = document.createElement('div');
            noResults.id = 'no-chat-results';
            noResults.style.padding = '20px';
            noResults.style.textAlign = 'center';
            noResults.style.color = '#94a3b8';
            noResults.innerHTML = '<i class="fas fa-search" style="font-size: 2rem; margin-bottom: 10px; display: block;"></i>لا توجد محادثات مطابقة';
            list.appendChild(noResults);
        }
    } else {
        if (noResults) noResults.remove();
    }
}

function filterChatType(type) {
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    const list = document.getElementById('chatList');
    const items = list.getElementsByClassName('chat-item');

    for (let i = 0; i < items.length; i++) {
        // For demo purposes, we'll simulate filters based on index or random data
        // In a real app, we'd check a property on the chat object
        if (type === 'all') {
            items[i].style.display = "";
        } else if (type === 'unread') {
            // Simulate unread for first 2 items
            if (i < 2) items[i].style.display = "";
            else items[i].style.display = "none";
        } else if (type === 'archived') {
            // Simulate archived for last item
            if (i === items.length - 1) items[i].style.display = "";
            else items[i].style.display = "none";
        }
    }
}

// Recommendation Modal Logic
const recommendationsData = {
    1: {
        name: "أ. محمد العتيبي",
        role: "المدير التنفيذي - شركة البناء الحديث",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
        text: "تجربة استثنائية مع كواسر الرياض. الاحترافية في التعامل والدقة في المواعيد كانت مبهرة. تم تنفيذ مشروع البرج التجاري بجودة فاقت التوقعات. الفريق الهندسي كان متعاوناً جداً وقدم حلولاً مبتكرة للتحديات التي واجهتنا أثناء التنفيذ.",
        project: "برج تجاري - العليا",
        date: "15 يناير 2024",
        value: "15,000,000 ر.س",
        duration: "18 شهر"
    },
    2: {
        name: "م. خالد الدوسري",
        role: "مالك فيلا خاصة",
        img: "https://randomuser.me/api/portraits/men/45.jpg",
        text: "فريق عمل متميز جداً. حولوا حلم منزلي إلى واقع أجمل مما تخيلت. الاهتمام بالتفاصيل الدقيقة في التشطيبات كان رائعاً. شكراً للمهندس المشرف على صبره وتفهمه لجميع تعديلاتنا.",
        project: "فيلا سكنية - الملقا",
        date: "20 نوفمبر 2023",
        value: "3,500,000 ر.س",
        duration: "12 شهر"
    },
    3: {
        name: "د. سعد القحطاني",
        role: "مدير مجمع طبي",
        img: "https://randomuser.me/api/portraits/men/64.jpg",
        text: "السرعة في الإنجاز مع الحفاظ على معايير الجودة العالية هو ما يميز كواسر الرياض. أنصح بشدة بالتعامل معهم للمشاريع الكبيرة. التزامهم باشتراطات وزارة الصحة والدفاع المدني كان دقيقاً جداً.",
        project: "مجمع طبي - التخصصي",
        date: "05 ديسمبر 2023",
        value: "8,200,000 ر.س",
        duration: "14 شهر"
    }
};

function openRecModal(id) {
    const data = recommendationsData[id];
    if (!data) return;

    const modal = document.getElementById('recModal');
    const body = document.getElementById('recModalBody');

    body.innerHTML = `
        <div class="rec-modal-header">
            <img src="${data.img}" alt="${data.name}">
            <h2>${data.name}</h2>
            <p>${data.role}</p>
            <div style="color: #fbbf24; margin-top: 10px;">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
        </div>
        <div class="rec-full-text">
            <p>"${data.text}"</p>
        </div>
        <div class="rec-details-grid">
            <div class="detail-box">
                <label>المشروع</label>
                <strong>${data.project}</strong>
            </div>
            <div class="detail-box">
                <label>تاريخ التسليم</label>
                <strong>${data.date}</strong>
            </div>
            <div class="detail-box">
                <label>قيمة المشروع</label>
                <strong>${data.value}</strong>
            </div>
            <div class="detail-box">
                <label>مدة التنفيذ</label>
                <strong>${data.duration}</strong>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
}

// Close Rec Modal
document.addEventListener('DOMContentLoaded', () => {
    const recModal = document.getElementById('recModal');
    if (recModal) {
        const closeBtn = recModal.querySelector('.close-modal');
        closeBtn.onclick = () => recModal.style.display = 'none';
        window.addEventListener('click', (e) => {
            if (e.target === recModal) recModal.style.display = 'none';
        });
    }
});
// Contact Form Submission Handler
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const countryCode = document.getElementById('countryCode').value;
            const phone = document.getElementById('phoneNumber').value;
            const message = document.getElementById('contactMessage').value;

            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            btn.disabled = true;

            // Simulate API call and save to "database"
            setTimeout(() => {
                const savedClients = JSON.parse(localStorage.getItem('kawaser_clients') || '[]');
                const newId = savedClients.length > 0 ? Math.max(...savedClients.map(c => c.id)) + 1 : 1000001; // Start high for contact requests

                const newClient = {
                    id: newId,
                    name: name,
                    phone: `${countryCode}${phone}`,
                    email: email,
                    city: 'الرياض (طلب استفسار)',
                    project: {
                        title: 'استفسار جديد من الموقع',
                        type: 'قيد الدراسة',
                        budget: 0,
                        status: 'pending',
                        progress: 0
                    },
                    notes: message,
                    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ca8a04&color=fff`,
                    manual: true,
                    source: 'contact_form',
                    date: new Date().toISOString()
                };

                savedClients.unshift(newClient);
                localStorage.setItem('kawaser_clients', JSON.stringify(savedClients));

                showToast('تم إرسال طلبك بنجاح! سيتم إضافته لقاعدة بيانات العملاء.', 'success');

                btn.innerHTML = originalText;
                btn.disabled = false;
                contactForm.reset();
            }, 1500);
        });
    }
});
