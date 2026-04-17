// ============================================
// CBT Seleksi — Login Page Logic
// ============================================
import { CONFIG } from './config.js';

const form = document.getElementById('loginForm');
const nameInput = document.getElementById('full_name');
const schoolInput = document.getElementById('school_name');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnIcon = document.getElementById('btnIcon');
const btnSpinner = document.getElementById('btnSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');

// Check if exam is already in progress
function checkExistingSession() {
    const examState = sessionStorage.getItem('examState');
    if (examState) {
        const state = JSON.parse(examState);
        if (state.inProgress) {
            if (confirm('Anda memiliki sesi ujian yang sedang berlangsung. Lanjutkan?')) {
                window.location.href = 'exam.html';
                return true;
            } else {
                sessionStorage.removeItem('examState');
                sessionStorage.removeItem('examAnswers');
            }
        }
    }
    return false;
}

function showError(msg) {
    errorText.textContent = msg;
    errorMessage.classList.remove('hidden');
    errorMessage.classList.add('flex');
    setTimeout(() => {
        errorMessage.classList.add('hidden');
        errorMessage.classList.remove('flex');
    }, 5000);
}

function setLoading(loading) {
    submitBtn.disabled = loading;
    if (loading) {
        btnText.textContent = 'Memuat...';
        btnIcon.classList.add('hidden');
        btnSpinner.classList.remove('hidden');
    } else {
        btnText.textContent = 'Mulai Ujian';
        btnIcon.classList.remove('hidden');
        btnSpinner.classList.add('hidden');
    }
}

// Fetch exam settings from server
async function fetchSettings() {
    try {
        const response = await fetch(`${CONFIG.API_URL}?type=pengaturan`);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        return data;
    } catch (err) {
        console.warn('Could not fetch settings, using defaults:', err);
        return { durasi: CONFIG.DEFAULT_EXAM_DURATION };
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const school = schoolInput.value.trim();

    if (!name) {
        showError('Nama lengkap wajib diisi');
        nameInput.focus();
        return;
    }
    if (name.length < 3) {
        showError('Nama lengkap minimal 3 karakter');
        nameInput.focus();
        return;
    }
    if (!school) {
        showError('Asal sekolah wajib diisi');
        schoolInput.focus();
        return;
    }

    setLoading(true);

    try {
        // Fetch exam settings
        const settings = await fetchSettings();

        // Store user data in session
        sessionStorage.setItem('userData', JSON.stringify({
            nama: name,
            sekolah: school,
            startTime: Date.now(),
        }));

        // Store exam settings
        sessionStorage.setItem('examSettings', JSON.stringify({
            durasi: settings.durasi || CONFIG.DEFAULT_EXAM_DURATION,
        }));

        // Navigate to exam
        window.location.href = 'exam.html';
    } catch (err) {
        showError('Gagal memulai ujian. Periksa koneksi internet Anda.');
        setLoading(false);
    }
});

// Init
document.addEventListener('DOMContentLoaded', () => {
    if (!checkExistingSession()) {
        nameInput.focus();
    }
});
