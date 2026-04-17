// ============================================
// CBT Seleksi — Exam Engine
// ============================================
import { CONFIG } from './config.js';

// ─── State ────────────────────────────────
let questions = [];
let answers = [];          // user's selected answers (index 0-3 or null)
let currentIndex = 0;
let totalQuestions = 0;
let timerInterval = null;
let remainingSeconds = 0;
let violations = 0;
let examStartTime = 0;
let isSubmitting = false;
let shuffleMap = [];       // maps display index → original question index

// ─── DOM References ───────────────────────
const els = {
    timerDisplay: document.getElementById('timerDisplay'),
    timerContainer: document.getElementById('timerContainer'),
    progressBar: document.getElementById('progressBar'),
    questionGrid: document.getElementById('questionGrid'),
    answeredCount: document.getElementById('answeredCount'),
    questionLabel: document.getElementById('questionLabel'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    questionContent: document.getElementById('questionContent'),
    loadingSkeleton: document.getElementById('loadingSkeleton'),
    errorState: document.getElementById('errorState'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    nextBtnText: document.getElementById('nextBtnText'),
    submitExamBtn: document.getElementById('submitExamBtn'),
    submitModal: document.getElementById('submitModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalCancel: document.getElementById('modalCancel'),
    modalConfirm: document.getElementById('modalConfirm'),
    modalInfo: document.getElementById('modalInfo'),
    warningToast: document.getElementById('warningToast'),
    warningText: document.getElementById('warningText'),
    submittingOverlay: document.getElementById('submittingOverlay'),
    retryBtn: document.getElementById('retryBtn'),
    sidebarToggle: document.getElementById('sidebarToggle'),
    sidebarClose: document.getElementById('sidebarClose'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    sidebar: document.getElementById('sidebar'),
    userInitial: document.getElementById('userInitial'),
    flagBtn: document.getElementById('flagBtn'),
    bottomBar: document.getElementById('bottomBar'),
};

// ─── Initialization ───────────────────────
async function init() {
    // Check session
    const userData = sessionStorage.getItem('userData');
    if (!userData) {
        window.location.href = 'index.html';
        return;
    }

    const user = JSON.parse(userData);
    els.userInitial.textContent = user.nama.charAt(0).toUpperCase();

    // Get exam settings
    const settings = JSON.parse(sessionStorage.getItem('examSettings') || '{}');
    const durationMinutes = settings.durasi || CONFIG.DEFAULT_EXAM_DURATION;

    // Check for existing exam state (resume)
    const savedState = sessionStorage.getItem('examState');
    if (savedState) {
        const state = JSON.parse(savedState);
        if (state.inProgress) {
            remainingSeconds = state.remainingSeconds;
            violations = state.violations || 0;
        }
    }

    // Setup sidebar toggle
    setupSidebar();

    // Setup event listeners
    setupEventListeners();

    // Setup anti-cheating
    setupAntiCheat();

    // Load questions
    await loadQuestions(durationMinutes);
}

// ─── Load Questions ───────────────────────
async function loadQuestions(durationMinutes) {
    try {
        showLoading();
        
        const response = await fetch(`${CONFIG.API_URL}?type=soal`);
        if (!response.ok) throw new Error('Failed to fetch');
        
        const data = await response.json();
        
        if (!data || !data.soal || data.soal.length === 0) {
            throw new Error('No questions found');
        }

        questions = data.soal;
        totalQuestions = questions.length;

        // Shuffle questions
        shuffleMap = Array.from({ length: totalQuestions }, (_, i) => i);
        shuffleArray(shuffleMap);

        // Restore or initialize answers
        const savedAnswers = sessionStorage.getItem('examAnswers');
        if (savedAnswers) {
            answers = JSON.parse(savedAnswers);
            // Ensure array length matches
            while (answers.length < totalQuestions) answers.push(null);
        } else {
            answers = new Array(totalQuestions).fill(null);
        }

        // Initialize timer
        if (remainingSeconds <= 0) {
            remainingSeconds = durationMinutes * 60;
        }
        examStartTime = Date.now();

        // Build UI
        buildQuestionGrid();
        renderQuestion(0);
        startTimer();
        showContent();

        // Save initial state
        saveState();

    } catch (err) {
        console.error('Error loading questions:', err);
        showError();
    }
}

// ─── Timer ────────────────────────────────
function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        remainingSeconds--;
        updateTimerDisplay();
        saveState();

        if (remainingSeconds <= 300 && remainingSeconds > 0) {
            els.timerContainer.classList.add('timer-warning');
        }

        if (remainingSeconds <= 0) {
            clearInterval(timerInterval);
            autoSubmit('Waktu ujian telah habis');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.max(0, Math.floor(remainingSeconds / 60));
    const seconds = Math.max(0, remainingSeconds % 60);
    els.timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// ─── Question Grid ────────────────────────
function buildQuestionGrid() {
    els.questionGrid.innerHTML = '';
    for (let i = 0; i < totalQuestions; i++) {
        const btn = document.createElement('button');
        btn.className = getGridButtonClass(i);
        btn.textContent = i + 1;
        btn.dataset.index = i;
        btn.addEventListener('click', () => {
            renderQuestion(i);
            closeSidebar();
        });
        els.questionGrid.appendChild(btn);
    }
    updateAnsweredCount();
}

function getGridButtonClass(index) {
    const base = 'aspect-square flex items-center justify-center rounded-md font-headline font-bold text-sm transition-all hover:scale-105';
    if (index === currentIndex) {
        return `${base} bg-primary text-on-primary ring-4 ring-primary-fixed/30`;
    } else if (answers[index] !== null) {
        return `${base} bg-secondary-container text-on-secondary-container`;
    } else {
        return `${base} bg-surface-container-high text-on-surface-variant hover:bg-surface-variant`;
    }
}

function updateQuestionGrid() {
    const buttons = els.questionGrid.querySelectorAll('button');
    buttons.forEach((btn, i) => {
        btn.className = getGridButtonClass(i);
    });
    updateAnsweredCount();
}

function updateAnsweredCount() {
    const answered = answers.filter(a => a !== null).length;
    els.answeredCount.textContent = `${answered} dari ${totalQuestions} soal dijawab`;
}

// ─── Render Question ──────────────────────
function renderQuestion(index) {
    currentIndex = index;
    const q = questions[shuffleMap[index]];

    // Update label
    els.questionLabel.textContent = `Soal ${String(index + 1).padStart(2, '0')}`;
    els.questionText.textContent = q.soal;

    // Update progress bar
    els.progressBar.style.width = `${((index + 1) / totalQuestions) * 100}%`;

    // Render options
    const options = [q.a, q.b, q.c, q.d];
    const letters = ['A', 'B', 'C', 'D'];
    
    els.optionsContainer.innerHTML = '';
    options.forEach((opt, i) => {
        const isSelected = answers[index] === i;
        const label = document.createElement('label');
        label.className = isSelected
            ? 'group relative flex items-center p-4 md:p-6 bg-primary-fixed/20 rounded-lg cursor-pointer ring-2 ring-primary shadow-sm transition-all'
            : 'group relative flex items-center p-4 md:p-6 bg-surface-container-lowest rounded-lg cursor-pointer transition-all hover:bg-surface-bright hover:shadow-md ring-1 ring-outline-variant/10';
        
        label.innerHTML = `
            <input class="hidden" name="exam_choice" type="radio" ${isSelected ? 'checked' : ''}/>
            <div class="flex items-center gap-4 md:gap-6 w-full">
                <span class="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-md ${isSelected ? 'bg-primary text-on-primary' : 'border-2 border-outline-variant text-on-surface-variant group-hover:border-primary group-hover:text-primary'} font-headline font-bold transition-all text-sm md:text-base">${letters[i]}</span>
                <span class="text-base md:text-lg ${isSelected ? 'font-bold' : 'font-medium'} text-on-surface">${opt}</span>
            </div>
            ${isSelected ? '<span class="material-symbols-outlined text-primary ml-auto shrink-0" style="font-variation-settings: \'FILL\' 1;">check_circle</span>' : ''}
        `;

        label.addEventListener('click', (e) => {
            e.preventDefault();
            selectAnswer(index, i);
        });

        els.optionsContainer.appendChild(label);
    });

    // Update navigation buttons
    els.prevBtn.disabled = index === 0;
    
    if (index === totalQuestions - 1) {
        els.nextBtnText.textContent = 'Selesai';
        els.submitExamBtn.classList.remove('hidden');
    } else {
        els.nextBtnText.textContent = 'Selanjutnya';
        els.submitExamBtn.classList.add('hidden');
    }

    // Update grid
    updateQuestionGrid();

    // Animate
    els.questionContent.classList.remove('animate-fadeSlide');
    void els.questionContent.offsetWidth; // trigger reflow
    els.questionContent.classList.add('animate-fadeSlide');

    saveState();
}

// ─── Answer Selection ─────────────────────
function selectAnswer(questionIndex, optionIndex) {
    // Toggle answer (click same to deselect)
    if (answers[questionIndex] === optionIndex) {
        answers[questionIndex] = null;
    } else {
        answers[questionIndex] = optionIndex;
    }
    
    // Save answers
    sessionStorage.setItem('examAnswers', JSON.stringify(answers));
    
    // Re-render current question
    renderQuestion(questionIndex);
}

// ─── Navigation ───────────────────────────
function goNext() {
    if (currentIndex < totalQuestions - 1) {
        renderQuestion(currentIndex + 1);
    } else {
        showSubmitModal();
    }
}

function goPrev() {
    if (currentIndex > 0) {
        renderQuestion(currentIndex - 1);
    }
}

// ─── Submit Flow ──────────────────────────
function showSubmitModal() {
    const answered = answers.filter(a => a !== null).length;
    const unanswered = totalQuestions - answered;
    els.modalInfo.textContent = `${answered} soal dijawab, ${unanswered} soal belum dijawab. Jawaban tidak bisa diubah setelah diselesaikan.`;
    els.submitModal.classList.remove('hidden');
}

function hideSubmitModal() {
    els.submitModal.classList.add('hidden');
}

async function submitExam(reason = '') {
    if (isSubmitting) return;
    isSubmitting = true;

    clearInterval(timerInterval);
    els.submittingOverlay.classList.remove('hidden');

    const userData = JSON.parse(sessionStorage.getItem('userData'));
    const elapsed = Math.floor((Date.now() - examStartTime) / 1000);
    const settings = JSON.parse(sessionStorage.getItem('examSettings') || '{}');
    const totalDuration = (settings.durasi || CONFIG.DEFAULT_EXAM_DURATION) * 60;
    const durasiMenit = Math.ceil((totalDuration - remainingSeconds) / 60);

    // Map answers back to original question order for server validation
    const mappedAnswers = [];
    for (let i = 0; i < totalQuestions; i++) {
        const originalIndex = shuffleMap[i];
        const answerIndex = answers[i];
        mappedAnswers.push({
            no: originalIndex + 1, // question number (1-based)
            jawaban: answerIndex !== null ? answerIndex : -1
        });
    }

    try {
        const response = await fetch(CONFIG.API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nama: userData.nama,
                sekolah: userData.sekolah,
                jawaban: mappedAnswers,
                durasi: durasiMenit,
                totalSoal: totalQuestions,
            }),
        });

        const result = await response.json();

        // Store result in session
        sessionStorage.setItem('examResult', JSON.stringify({
            nama: userData.nama,
            sekolah: userData.sekolah,
            skor: result.skor,
            benar: result.benar,
            totalSoal: totalQuestions,
            durasi: durasiMenit,
            totalDurasi: Math.floor(totalDuration / 60),
            reason: reason,
        }));

        // Clean up exam state
        sessionStorage.removeItem('examState');
        sessionStorage.removeItem('examAnswers');
        sessionStorage.removeItem('userData');
        sessionStorage.removeItem('examSettings');

        // Navigate to results
        window.location.href = 'result.html';

    } catch (err) {
        console.error('Submit error:', err);
        isSubmitting = false;
        els.submittingOverlay.classList.add('hidden');
        
        // Fallback: calculate locally
        const answered = answers.filter(a => a !== null).length;
        sessionStorage.setItem('examResult', JSON.stringify({
            nama: userData.nama,
            sekolah: userData.sekolah,
            skor: -1, // indicate local calc needed
            benar: answered,
            totalSoal: totalQuestions,
            durasi: durasiMenit,
            totalDurasi: Math.floor(totalDuration / 60),
            reason: reason,
            error: 'Gagal mengirim ke server. Hasil disimpan lokal.',
        }));
        
        sessionStorage.removeItem('examState');
        sessionStorage.removeItem('examAnswers');
        
        window.location.href = 'result.html';
    }
}

function autoSubmit(reason) {
    hideSubmitModal();
    submitExam(reason);
}

// ─── Anti-Cheating ────────────────────────
function setupAntiCheat() {
    let debounceTimer = null;

    document.addEventListener('visibilitychange', () => {
        if (document.hidden && !isSubmitting) {
            // Debounce to avoid false triggers
            debounceTimer = setTimeout(() => {
                violations++;
                saveState();

                if (violations >= CONFIG.MAX_VIOLATIONS) {
                    showWarning(`Pelanggaran ke-${violations}! Ujian akan dikirim otomatis.`);
                    setTimeout(() => autoSubmit('Auto-submit: terlalu banyak pelanggaran tab switching'), 2000);
                } else {
                    showWarning(`Peringatan ${violations}/${CONFIG.MAX_VIOLATIONS}: Jangan meninggalkan halaman ujian!`);
                }
            }, 500);
        } else {
            clearTimeout(debounceTimer);
        }
    });

    // Prevent right-click
    document.addEventListener('contextmenu', (e) => e.preventDefault());

    // Prevent common shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'u', 'p', 's'].includes(e.key.toLowerCase())) {
            e.preventDefault();
        }
        if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
            e.preventDefault();
        }
    });
}

function showWarning(text) {
    els.warningText.textContent = text;
    els.warningToast.classList.remove('hidden');
    setTimeout(() => {
        els.warningToast.classList.add('hidden');
    }, 4000);
}

// ─── Sidebar Mobile ───────────────────────
function setupSidebar() {
    els.sidebarToggle.addEventListener('click', openSidebar);
    els.sidebarClose.addEventListener('click', closeSidebar);
    els.sidebarOverlay.addEventListener('click', closeSidebar);
}

function openSidebar() {
    els.sidebar.classList.remove('-translate-x-full');
    els.sidebarOverlay.classList.remove('hidden');
}

function closeSidebar() {
    els.sidebar.classList.add('-translate-x-full');
    els.sidebarOverlay.classList.add('hidden');
}

// ─── Event Listeners ──────────────────────
function setupEventListeners() {
    els.nextBtn.addEventListener('click', goNext);
    els.prevBtn.addEventListener('click', goPrev);
    els.submitExamBtn.addEventListener('click', showSubmitModal);
    els.modalCancel.addEventListener('click', hideSubmitModal);
    els.modalOverlay.addEventListener('click', hideSubmitModal);
    els.modalConfirm.addEventListener('click', () => {
        hideSubmitModal();
        submitExam('Manual submit');
    });
    els.retryBtn?.addEventListener('click', () => {
        const settings = JSON.parse(sessionStorage.getItem('examSettings') || '{}');
        loadQuestions(settings.durasi || CONFIG.DEFAULT_EXAM_DURATION);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext();
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goPrev();
        if (['1', '2', '3', '4'].includes(e.key)) {
            selectAnswer(currentIndex, parseInt(e.key) - 1);
        }
        if (['a', 'A'].includes(e.key)) selectAnswer(currentIndex, 0);
        if (['b', 'B'].includes(e.key)) selectAnswer(currentIndex, 1);
        if (['c', 'C'].includes(e.key)) selectAnswer(currentIndex, 2);
        if (['d', 'D'].includes(e.key)) selectAnswer(currentIndex, 3);
    });
}

// ─── State Persistence ────────────────────
function saveState() {
    sessionStorage.setItem('examState', JSON.stringify({
        inProgress: true,
        currentIndex,
        remainingSeconds,
        violations,
        shuffleMap,
    }));
    sessionStorage.setItem('examAnswers', JSON.stringify(answers));
}

// ─── UI Helpers ───────────────────────────
function showLoading() {
    els.loadingSkeleton.classList.remove('hidden');
    els.questionContent.classList.add('hidden');
    els.errorState.classList.add('hidden');
}

function showContent() {
    els.loadingSkeleton.classList.add('hidden');
    els.questionContent.classList.remove('hidden');
    els.errorState.classList.add('hidden');
}

function showError() {
    els.loadingSkeleton.classList.add('hidden');
    els.questionContent.classList.add('hidden');
    els.errorState.classList.remove('hidden');
}

// Fisher-Yates shuffle
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ─── Start ────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
