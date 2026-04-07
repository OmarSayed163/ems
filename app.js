// ===== app.js - Frontend Logic for Curriculum Display =====

document.addEventListener('DOMContentLoaded', () => {
    renderStaffInfo();
    renderCurriculum();
    initScrollAnimations();
});

// ===== Render Staff Info =====
function renderStaffInfo() {
    const staff = DataManager.getStaff();
    
    // School name in navbar
    const schoolNameEl = document.getElementById('school-name');
    if (schoolNameEl) schoolNameEl.textContent = staff.schoolName;

    // Hero school name
    const heroSchool = document.getElementById('hero-school-name');
    if (heroSchool) heroSchool.textContent = staff.schoolName;

    // Staff section
    const principalName = document.getElementById('principal-name');
    if (principalName) principalName.textContent = staff.principal;

    const principalTitle = document.getElementById('principal-title');
    if (principalTitle) principalTitle.textContent = staff.principalTitle;

    const deptHeadName = document.getElementById('dept-head-name');
    if (deptHeadName) deptHeadName.textContent = staff.deptHead;

    const deptHeadTitle = document.getElementById('dept-head-title');
    if (deptHeadTitle) deptHeadTitle.textContent = staff.deptHeadTitle;

    // Footer dev credit
    const devName = document.getElementById('dev-name');
    if (devName) devName.textContent = staff.developer;

    // About section duplicates
    const principalName2 = document.getElementById('principal-name-2');
    if (principalName2) principalName2.textContent = staff.principal;
    const principalTitle2 = document.getElementById('principal-title-2');
    if (principalTitle2) principalTitle2.textContent = staff.principalTitle;
    const deptHeadName2 = document.getElementById('dept-head-name-2');
    if (deptHeadName2) deptHeadName2.textContent = staff.deptHead;
    const deptHeadTitle2 = document.getElementById('dept-head-title-2');
    if (deptHeadTitle2) deptHeadTitle2.textContent = staff.deptHeadTitle;
}

// ===== Render Curriculum =====
function renderCurriculum() {
    const curriculum = DataManager.getCurriculum();
    const container = document.getElementById('curriculum-container');
    if (!container) return;

    container.innerHTML = '';

    curriculum.forEach((unit, idx) => {
        const unitEl = document.createElement('div');
        unitEl.className = 'curriculum-unit';
        unitEl.innerHTML = `
            <div class="unit-header" onclick="toggleUnit(this)" role="button" tabindex="0" aria-expanded="false">
                <div class="unit-title">
                    <i class="${unit.icon}"></i>
                    <span>${unit.title}</span>
                </div>
                <div class="unit-badge">${unit.chapters.length} فصول</div>
                <i class="fa-solid fa-chevron-down unit-chevron"></i>
            </div>
            <div class="unit-body">
                ${unit.chapters.map(ch => `
                    <div class="chapter-item">
                        <div class="chapter-header" onclick="toggleChapter(this)" role="button" tabindex="0" aria-expanded="false">
                            <span><i class="fa-solid fa-book-open"></i> ${ch.title}</span>
                            <i class="fa-solid fa-angle-down ch-chevron"></i>
                        </div>
                        <div class="chapter-content">
                            ${ch.content}
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(unitEl);

        // Auto-open first unit
        if (idx === 0) {
            setTimeout(() => {
                const header = unitEl.querySelector('.unit-header');
                if (header) toggleUnit(header);
            }, 300);
        }
    });
}

// ===== Toggle Accordion =====
function toggleUnit(header) {
    const unit = header.parentElement;
    const isOpen = unit.classList.contains('open');

    // Close all units
    document.querySelectorAll('.curriculum-unit.open').forEach(u => {
        u.classList.remove('open');
        u.querySelector('.unit-header').setAttribute('aria-expanded', 'false');
    });

    // Toggle current
    if (!isOpen) {
        unit.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
    }
}

function toggleChapter(header) {
    const chapter = header.parentElement;
    const isOpen = chapter.classList.contains('open');

    // Close siblings
    const parent = chapter.parentElement;
    parent.querySelectorAll('.chapter-item.open').forEach(c => {
        c.classList.remove('open');
        c.querySelector('.chapter-header').setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
        chapter.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
    }
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .tool-item, .curriculum-unit, .dedication-card, .staff-card').forEach(el => {
        el.classList.add('animate-target');
        observer.observe(el);
    });
}

// ===== Smooth scroll for nav links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
