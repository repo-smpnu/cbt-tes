// ============================================
// CBT Seleksi — Admin Dashboard Logic
// ============================================
import { CONFIG } from './config.js';

// ─── State ────────────────────────────────
let results = [];
let filteredResults = [];
let currentPage = 1;
const perPage = 10;
let refreshTimer = null;
let isAuthenticated = false;
let showSettings = false;

// ─── DOM ──────────────────────────────────
const els = {
    loginModal: document.getElementById('loginModal'),
    adminLoginForm: document.getElementById('adminLoginForm'),
    adminPassword: document.getElementById('adminPassword'),
    loginError: document.getElementById('loginError'),
    totalPeserta: document.getElementById('totalPeserta'),
    avgScore: document.getElementById('avgScore'),
    avgBar: document.getElementById('avgBar'),
    maxScore: document.getElementById('maxScore'),
    chartContainer: document.getElementById('chartContainer'),
    top3Container: document.getElementById('top3Container'),
    rankingBody: document.getElementById('rankingBody'),
    pagination: document.getElementById('pagination'),
    searchInput: document.getElementById('searchInput'),
    exportBtn: document.getElementById('exportBtn'),
    lastUpdated: document.getElementById('lastUpdated'),
    refreshBtn: document.getElementById('refreshBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    sideLogout: document.getElementById('sideLogout'),
    mobileSideToggle: document.getElementById('mobileSideToggle'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    adminSidebar: document.getElementById('adminSidebar'),
    navSettings: document.getElementById('navSettings'),
    settingsPanel: document.getElementById('settingsPanel'),
    durasiInput: document.getElementById('durasiInput'),
    saveDurasiBtn: document.getElementById('saveDurasiBtn'),
    durasiStatus: document.getElementById('durasiStatus'),
    savePasswordBtn: document.getElementById('savePasswordBtn'),
    newPasswordInput: document.getElementById('newPasswordInput'),
};

// ─── Init ─────────────────────────────────
function init() {
    // Check if already authenticated
    const auth = sessionStorage.getItem('adminAuth');
    if (auth === 'true') {
        authenticate();
    }

    setupEventListeners();
}

function setupEventListeners() {
    // Login form
    els.adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pwd = els.adminPassword.value;
        if (pwd === CONFIG.ADMIN_PASSWORD) {
            sessionStorage.setItem('adminAuth', 'true');
            authenticate();
        } else {
            els.loginError.classList.remove('hidden');
            setTimeout(() => els.loginError.classList.add('hidden'), 3000);
        }
    });

    // Logout
    els.logoutBtn.addEventListener('click', logout);
    els.sideLogout.addEventListener('click', logout);

    // Search
    els.searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        filteredResults = results.filter(r =>
            r.nama.toLowerCase().includes(query) ||
            r.sekolah.toLowerCase().includes(query)
        );
        currentPage = 1;
        renderRanking();
        renderPagination();
    });

    // Export
    els.exportBtn.addEventListener('click', exportCSV);

    // Refresh
    els.refreshBtn.addEventListener('click', fetchResults);

    // Mobile sidebar
    els.mobileSideToggle.addEventListener('click', () => {
        els.adminSidebar.classList.remove('-translate-x-full');
        els.sidebarOverlay.classList.remove('hidden');
    });
    els.sidebarOverlay.addEventListener('click', closeSidebar);

    // Settings nav
    els.navSettings.addEventListener('click', (e) => {
        e.preventDefault();
        showSettings = !showSettings;
        els.settingsPanel.classList.toggle('hidden', !showSettings);
        closeSidebar();
    });

    // Save duration
    els.saveDurasiBtn.addEventListener('click', saveDuration);

    // Save password
    els.savePasswordBtn.addEventListener('click', savePassword);
}

function closeSidebar() {
    els.adminSidebar.classList.add('-translate-x-full');
    els.sidebarOverlay.classList.add('hidden');
}

function authenticate() {
    isAuthenticated = true;
    els.loginModal.classList.add('hidden');
    fetchResults();
    fetchSettings();

    // Auto-refresh
    refreshTimer = setInterval(fetchResults, CONFIG.AUTO_REFRESH_INTERVAL);
}

function logout() {
    sessionStorage.removeItem('adminAuth');
    clearInterval(refreshTimer);
    window.location.reload();
}

// ─── Fetch Data ───────────────────────────
async function fetchResults() {
    try {
        const response = await fetch(`${CONFIG.API_URL}?type=hasil`);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();

        results = (data.hasil || []).sort((a, b) => b.skor - a.skor);
        filteredResults = [...results];
        currentPage = 1;

        renderStats();
        renderChart();
        renderTop3();
        renderRanking();
        renderPagination();

        const now = new Date();
        els.lastUpdated.textContent = `Update terakhir: ${now.toLocaleTimeString('id-ID')}`;
    } catch (err) {
        console.error('Fetch error:', err);
        els.lastUpdated.textContent = 'Gagal memuat data';
    }
}

async function fetchSettings() {
    try {
        const response = await fetch(`${CONFIG.API_URL}?type=pengaturan`);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        if (data.durasi) {
            els.durasiInput.value = data.durasi;
        }
    } catch (err) {
        console.warn('Could not fetch settings:', err);
    }
}

// ─── Render Stats ─────────────────────────
function renderStats() {
    const total = results.length;
    const avg = total > 0 ? Math.round(results.reduce((s, r) => s + r.skor, 0) / total * 10) / 10 : 0;
    const max = total > 0 ? Math.max(...results.map(r => r.skor)) : 0;

    animateNumber(els.totalPeserta, total);
    els.avgScore.innerHTML = `${avg}<span class="text-lg font-medium text-on-surface-variant ml-1">%</span>`;
    setTimeout(() => { els.avgBar.style.width = `${avg}%`; }, 200);
    els.maxScore.innerHTML = `${max}<span class="text-lg font-medium text-on-surface-variant ml-1">%</span>`;
}

function animateNumber(el, target) {
    let current = 0;
    const duration = 800;
    const start = performance.now();
    function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        current = Math.round(progress * target);
        el.textContent = current.toLocaleString('id-ID');
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

// ─── Render Chart ─────────────────────────
function renderChart() {
    // Count per bucket
    const buckets = [0, 0, 0, 0, 0]; // 0-20, 21-40, 41-60, 61-80, 81-100
    results.forEach(r => {
        if (r.skor <= 20) buckets[0]++;
        else if (r.skor <= 40) buckets[1]++;
        else if (r.skor <= 60) buckets[2]++;
        else if (r.skor <= 80) buckets[3]++;
        else buckets[4]++;
    });

    const maxCount = Math.max(...buckets, 1);
    const opacities = ['primary/10', 'primary/20', 'primary/40', 'primary', 'primary/70'];

    // Remove existing bars (keep grid lines)
    els.chartContainer.querySelectorAll('.chart-bar').forEach(b => b.remove());

    buckets.forEach((count, i) => {
        const height = Math.max(5, (count / maxCount) * 100);
        const bar = document.createElement('div');
        bar.className = `chart-bar flex-1 bg-${opacities[i]} rounded-t-lg transition-all duration-700 hover:opacity-80 relative group cursor-pointer`;
        bar.style.height = `${height}%`;
        bar.innerHTML = `
            <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                ${count} peserta
            </div>
        `;
        els.chartContainer.appendChild(bar);
    });
}

// ─── Render Top 3 ─────────────────────────
function renderTop3() {
    const top3 = results.slice(0, 3);
    if (top3.length === 0) {
        els.top3Container.innerHTML = '<p class="text-on-surface-variant text-sm text-center py-8">Belum ada data</p>';
        return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    const bgClasses = [
        'p-4 rounded-xl bg-primary-fixed/30 border border-primary/5 relative',
        'p-4 rounded-xl hover:bg-surface-container-low transition-colors group',
        'p-4 rounded-xl hover:bg-surface-container-low transition-colors group'
    ];

    els.top3Container.innerHTML = top3.map((r, i) => {
        const initials = getInitials(r.nama);
        return `
        <div class="flex items-center gap-4 ${bgClasses[i]}">
            <div class="text-2xl ${i > 0 ? 'opacity-80' : 'text-3xl'}">${medals[i]}</div>
            <div class="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center border-2 ${i === 0 ? 'border-primary' : 'border-transparent'}">
                <span class="font-bold text-primary text-sm">${initials}</span>
            </div>
            <div class="flex-1 min-w-0">
                <h4 class="font-bold text-on-surface text-sm truncate">${r.nama}</h4>
                <p class="text-xs text-on-surface-variant truncate">${r.sekolah}</p>
            </div>
            <div class="text-primary font-black text-xs">
                ${r.skor}%
            </div>
        </div>`;
    }).join('');
}

// ─── Render Ranking Table ─────────────────
function renderRanking() {
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    const pageData = filteredResults.slice(start, end);

    if (pageData.length === 0) {
        els.rankingBody.innerHTML = '<tr><td colspan="5" class="text-center py-12 text-on-surface-variant">Tidak ada data</td></tr>';
        return;
    }

    els.rankingBody.innerHTML = pageData.map((r, i) => {
        const rank = start + i + 1;
        const initials = getInitials(r.nama);
        const colors = ['bg-tertiary-fixed-dim/20 text-tertiary', 'bg-secondary-fixed/30 text-secondary', 'bg-primary-fixed-dim/40 text-primary', 'bg-outline-variant/30 text-on-surface-variant'];
        const colorClass = colors[i % colors.length];

        return `
        <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-4 md:px-8 py-4 md:py-5">
                <span class="text-sm font-bold text-on-surface-variant">${String(rank).padStart(2, '0')}</span>
            </td>
            <td class="px-4 md:px-8 py-4 md:py-5">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full ${colorClass} flex items-center justify-center font-bold text-[10px] shrink-0">${initials}</div>
                    <div class="min-w-0">
                        <div class="text-sm font-bold truncate">${r.nama}</div>
                    </div>
                </div>
            </td>
            <td class="px-4 md:px-8 py-4 md:py-5 hidden sm:table-cell">
                <span class="text-sm text-on-surface-variant">${r.sekolah}</span>
            </td>
            <td class="px-4 md:px-8 py-4 md:py-5 text-sm text-on-surface-variant hidden md:table-cell">${r.durasi || '-'} menit</td>
            <td class="px-4 md:px-8 py-4 md:py-5 text-right font-headline font-black text-primary">${r.skor}%</td>
        </tr>`;
    }).join('');
}

// ─── Pagination ───────────────────────────
function renderPagination() {
    const totalPages = Math.ceil(filteredResults.length / perPage);
    if (totalPages <= 1) {
        els.pagination.innerHTML = '';
        return;
    }

    let html = '';
    
    // Prev button
    html += `<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-surface-container-high text-on-surface-variant hover:bg-surface-container-high ${currentPage === 1 ? 'opacity-30 cursor-not-allowed' : ''}" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}">
        <span class="material-symbols-outlined text-sm">chevron_left</span>
    </button>`;

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            html += `<button class="w-8 h-8 flex items-center justify-center rounded-md bg-primary text-white font-bold text-xs shadow-md">${i}</button>`;
        } else if (Math.abs(i - currentPage) <= 2 || i === 1 || i === totalPages) {
            html += `<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white text-on-surface-variant font-bold text-xs hover:bg-surface-container-low transition-colors" data-page="${i}">${i}</button>`;
        } else if (Math.abs(i - currentPage) === 3) {
            html += `<span class="w-8 h-8 flex items-center justify-center text-on-surface-variant text-xs">...</span>`;
        }
    }

    // Next button
    html += `<button class="w-8 h-8 flex items-center justify-center rounded-md bg-white border border-surface-container-high text-on-surface-variant hover:bg-surface-container-high ${currentPage === totalPages ? 'opacity-30 cursor-not-allowed' : ''}" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">
        <span class="material-symbols-outlined text-sm">chevron_right</span>
    </button>`;

    els.pagination.innerHTML = html;

    // Add click handlers
    els.pagination.querySelectorAll('button[data-page]').forEach(btn => {
        btn.addEventListener('click', () => {
            const page = parseInt(btn.dataset.page);
            if (page >= 1 && page <= totalPages) {
                currentPage = page;
                renderRanking();
                renderPagination();
            }
        });
    });
}

// ─── Settings ─────────────────────────────
async function saveDuration() {
    const durasi = parseInt(els.durasiInput.value);
    if (isNaN(durasi) || durasi < 5 || durasi > 300) {
        els.durasiStatus.textContent = 'Durasi harus antara 5-300 menit';
        els.durasiStatus.className = 'text-xs text-error mt-2';
        return;
    }

    els.saveDurasiBtn.disabled = true;
    els.saveDurasiBtn.textContent = 'Menyimpan...';

    try {
        const response = await fetch(CONFIG.API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'pengaturan', key: 'durasi', value: durasi }),
        });

        if (response.ok) {
            els.durasiStatus.textContent = `✓ Durasi ujian diubah menjadi ${durasi} menit`;
            els.durasiStatus.className = 'text-xs text-secondary mt-2';
        } else {
            throw new Error('Failed');
        }
    } catch (err) {
        els.durasiStatus.textContent = 'Gagal menyimpan. Coba lagi.';
        els.durasiStatus.className = 'text-xs text-error mt-2';
    }

    els.saveDurasiBtn.disabled = false;
    els.saveDurasiBtn.textContent = 'Simpan';
}

async function savePassword() {
    const newPwd = els.newPasswordInput.value;
    if (!newPwd || newPwd.length < 4) {
        alert('Password minimal 4 karakter');
        return;
    }

    try {
        await fetch(CONFIG.API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'pengaturan', key: 'password', value: newPwd }),
        });

        CONFIG.ADMIN_PASSWORD = newPwd;
        els.newPasswordInput.value = '';
        alert('Password berhasil diubah');
    } catch (err) {
        alert('Gagal mengubah password');
    }
}

// ─── Export CSV ────────────────────────────
function exportCSV() {
    if (results.length === 0) return;

    const headers = ['Rank', 'Nama', 'Sekolah', 'Nilai', 'Durasi (menit)', 'Timestamp'];
    const rows = results.map((r, i) => [
        i + 1,
        `"${r.nama}"`,
        `"${r.sekolah}"`,
        r.skor,
        r.durasi || '-',
        r.timestamp || '-'
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hasil-ujian-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

// ─── Helpers ──────────────────────────────
function getInitials(name) {
    return name.split(' ').slice(0, 2).map(w => w.charAt(0).toUpperCase()).join('');
}

// ─── Start ────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
