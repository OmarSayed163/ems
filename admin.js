// ===== admin.js - CMS Admin Logic =====

// Credentials stored as base64 (not plain text in source)
const _c = { u: 'YWRtaW4=', p: 'T21hciQkJCQ=' };

let currentCurriculum = [];
let isAuthenticated = false;

function togglePassword() {
    const pw = document.getElementById('login-password');
    const eye = document.getElementById('pw-eye');
    if (pw.type === 'password') { pw.type = 'text'; eye.className = 'fa-solid fa-eye-slash'; }
    else { pw.type = 'password'; eye.className = 'fa-solid fa-eye'; }
}

// ===== Login =====
function attemptLogin() {
    const user = document.getElementById('login-username').value;
    const pw = document.getElementById('login-password').value;

    if (user === atob(_c.u) && pw === atob(_c.p)) {
        isAuthenticated = true;
        document.getElementById('login-overlay').style.display = 'none';
        sessionStorage.setItem('elec_auth', btoa(Date.now().toString()));
        initAdmin();
    } else {
        document.getElementById('login-error').style.display = 'block';
        // Rate limiting: disable button briefly
        const btn = document.querySelector('.login-box .btn');
        btn.disabled = true;
        btn.textContent = 'انتظر...';
        setTimeout(() => { btn.disabled = false; btn.textContent = 'دخول'; }, 2000);
    }
}

// ===== Session Check =====
function checkSession() {
    const token = sessionStorage.getItem('elec_auth');
    if (token) {
        try {
            const timestamp = parseInt(atob(token));
            // Session valid for 4 hours
            if (Date.now() - timestamp < 4 * 60 * 60 * 1000) {
                return true;
            }
        } catch(e) {}
    }
    return false;
}

// ===== Init =====
function initAdmin() {
    loadStaffFields();
    loadCurriculumEditor();
}

// ===== Staff =====
function loadStaffFields() {
    const staff = DataManager.getStaff();
    document.getElementById('staff-school').value = staff.schoolName || '';
    document.getElementById('staff-principal').value = staff.principal || '';
    document.getElementById('staff-principal-title').value = staff.principalTitle || '';
    document.getElementById('staff-depthead').value = staff.deptHead || '';
    document.getElementById('staff-depthead-title').value = staff.deptHeadTitle || '';
    document.getElementById('staff-dev').value = staff.developer || '';
}

function saveStaff() {
    if (!isAuthenticated) return;
    const staff = {
        schoolName: document.getElementById('staff-school').value,
        principal: document.getElementById('staff-principal').value,
        principalTitle: document.getElementById('staff-principal-title').value,
        deptHead: document.getElementById('staff-depthead').value,
        deptHeadTitle: document.getElementById('staff-depthead-title').value,
        developer: document.getElementById('staff-dev').value
    };
    DataManager.saveStaff(staff);
    showToast('تم حفظ بيانات الطاقم بنجاح ✅');
}

// ===== Curriculum Editor =====
function loadCurriculumEditor() {
    currentCurriculum = DataManager.getCurriculum();
    renderCurriculumEditor();
}

function renderCurriculumEditor() {
    const container = document.getElementById('curriculum-editor');
    container.innerHTML = '';

    currentCurriculum.forEach((unit, uIdx) => {
        const unitCard = document.createElement('div');
        unitCard.className = 'unit-edit-card';
        unitCard.innerHTML = `
            <h3>
                <span><i class="${unit.icon}"></i> ${unit.title}</span>
                <button class="btn btn-danger btn-sm" onclick="deleteUnit(${uIdx})" title="حذف الباب"><i class="fa-solid fa-trash"></i></button>
            </h3>
            <div class="form-row" style="margin-bottom:10px;">
                <div class="form-group">
                    <label>عنوان الباب</label>
                    <input type="text" value="${escapeHtml(unit.title)}" onchange="currentCurriculum[${uIdx}].title=this.value; renderCurriculumEditor();">
                </div>
                <div class="form-group">
                    <label>أيقونة (Font Awesome class)</label>
                    <input type="text" value="${escapeHtml(unit.icon)}" onchange="currentCurriculum[${uIdx}].icon=this.value;" dir="ltr">
                </div>
            </div>
            <div id="chapters-${uIdx}">
                ${unit.chapters.map((ch, cIdx) => `
                    <div class="chapter-edit-item">
                        <h4>
                            <span>${ch.title}</span>
                            <button class="btn btn-danger btn-sm" onclick="deleteChapter(${uIdx},${cIdx})" title="حذف الفصل"><i class="fa-solid fa-trash"></i></button>
                        </h4>
                        <div class="form-group">
                            <label>عنوان الفصل</label>
                            <input type="text" value="${escapeHtml(ch.title)}" onchange="currentCurriculum[${uIdx}].chapters[${cIdx}].title=this.value;">
                        </div>
                        <div class="form-group">
                            <label>المحتوى (HTML)</label>
                            <textarea dir="rtl" onchange="currentCurriculum[${uIdx}].chapters[${cIdx}].content=this.value;">${escapeHtml(ch.content)}</textarea>
                        </div>
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-outline btn-sm" onclick="addChapter(${uIdx})" style="margin-top:10px;"><i class="fa-solid fa-plus"></i> إضافة فصل</button>
        `;
        container.appendChild(unitCard);
    });
}

function addUnit() {
    if (!isAuthenticated) return;
    const id = 'ch' + (currentCurriculum.length + 1);
    currentCurriculum.push({
        id: id,
        title: 'باب جديد',
        icon: 'fa-solid fa-folder',
        chapters: []
    });
    renderCurriculumEditor();
    showToast('تم إضافة باب جديد');
}

function deleteUnit(idx) {
    if (!isAuthenticated) return;
    if (confirm('هل أنت متأكد من حذف هذا الباب بالكامل؟')) {
        currentCurriculum.splice(idx, 1);
        renderCurriculumEditor();
        showToast('تم حذف الباب');
    }
}

function addChapter(unitIdx) {
    if (!isAuthenticated) return;
    const chId = currentCurriculum[unitIdx].id + '-' + (currentCurriculum[unitIdx].chapters.length + 1);
    currentCurriculum[unitIdx].chapters.push({
        id: chId,
        title: 'فصل جديد',
        content: '<p>أضف المحتوى هنا...</p>'
    });
    renderCurriculumEditor();
    showToast('تم إضافة فصل جديد');
}

function deleteChapter(unitIdx, chIdx) {
    if (!isAuthenticated) return;
    if (confirm('هل أنت متأكد من حذف هذا الفصل؟')) {
        currentCurriculum[unitIdx].chapters.splice(chIdx, 1);
        renderCurriculumEditor();
        showToast('تم حذف الفصل');
    }
}

function saveCurriculum() {
    if (!isAuthenticated) return;
    DataManager.saveCurriculum(currentCurriculum);
    showToast('تم حفظ المنهج بنجاح ✅');
}

// ===== Data Management =====
function exportData() {
    if (!isAuthenticated) return;
    const json = DataManager.exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'electrical_curriculum_backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('تم تصدير البيانات ✅');
}

function importData(event) {
    if (!isAuthenticated) return;
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            DataManager.importData(e.target.result);
            loadStaffFields();
            loadCurriculumEditor();
            showToast('تم استيراد البيانات بنجاح ✅');
        } catch (err) {
            alert('خطأ في الملف: ' + err.message);
        }
    };
    reader.readAsText(file);
}

function resetData() {
    if (!isAuthenticated) return;
    if (confirm('هل أنت متأكد من إعادة ضبط جميع البيانات إلى الافتراضية؟ سيتم حذف جميع التعديلات!')) {
        DataManager.resetAll();
        loadStaffFields();
        loadCurriculumEditor();
        showToast('تم إعادة الضبط بنجاح');
    }
}

function logout() {
    isAuthenticated = false;
    sessionStorage.removeItem('elec_auth');
    document.getElementById('login-overlay').style.display = 'flex';
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
    document.getElementById('login-error').style.display = 'none';
    showToast('تم تسجيل الخروج');
}

// ===== Helpers =====
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ===== DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', () => {
    // Check existing session
    if (checkSession()) {
        isAuthenticated = true;
        document.getElementById('login-overlay').style.display = 'none';
        initAdmin();
    } else {
        document.getElementById('login-username').focus();
    }
});
