// ============================================
// CBT Seleksi — Result Page Logic
// ============================================

function init() {
    const resultData = sessionStorage.getItem('examResult');
    if (!resultData) {
        window.location.href = 'index.html';
        return;
    }

    const result = JSON.parse(resultData);
    renderResult(result);
}

function renderResult(result) {
    const { nama, sekolah, skor, benar, totalSoal, durasi, totalDurasi, reason, error } = result;

    // Score
    const score = skor >= 0 ? skor : (totalSoal > 0 ? Math.round((benar / totalSoal) * 100) : 0);

    // Greeting
    const greeting = getGreeting(score, nama);
    document.getElementById('greetingText').innerHTML = greeting.title;
    document.getElementById('descriptionText').textContent = greeting.desc;

    // Animate score value
    animateScore(score);

    // Score ring
    const ringOffset = 440 - (440 * score / 100);
    const ring = document.getElementById('scoreRing');
    ring.style.strokeDashoffset = ringOffset;
    ring.style.stroke = getScoreColor(score);

    // Score badge
    document.getElementById('badgeText').textContent = getScoreLabel(score);
    const badgeEl = document.getElementById('scoreBadge');
    if (score < 40) {
        badgeEl.className = badgeEl.className.replace('bg-primary', 'bg-error');
    }

    // Duration
    document.getElementById('durasiValue').textContent = `${durasi} menit`;
    const durasiPct = Math.min(100, Math.round((durasi / totalDurasi) * 100));
    setTimeout(() => {
        document.getElementById('durasiBar').style.width = `${durasiPct}%`;
    }, 500);
    document.getElementById('durasiDetail').textContent = `${totalDurasi - durasi}m sisa dari ${totalDurasi}m total`;

    // Accuracy
    const salah = totalSoal - benar;
    document.getElementById('benarValue').textContent = `${benar} / ${totalSoal}`;
    document.getElementById('benarDetail').textContent = `${salah} Salah • 0 Tidak Dijawab`;

    // Accuracy dots
    const dotsContainer = document.getElementById('accuracyDots');
    const segments = 5;
    const correctSegments = Math.round((benar / totalSoal) * segments);
    for (let i = 0; i < segments; i++) {
        const dot = document.createElement('div');
        dot.className = `h-1.5 flex-1 rounded-full ${i < correctSegments ? 'bg-secondary' : 'bg-error/20'}`;
        dotsContainer.appendChild(dot);
    }

    // Proficiency
    const level = getProficiencyLevel(score);
    document.getElementById('levelValue').textContent = level.label;

    // Badges
    const badgesContainer = document.getElementById('badgesContainer');
    const badges = level.badges;
    badges.forEach(badge => {
        const div = document.createElement('div');
        div.className = `w-8 h-8 rounded-full ${badge.bg} flex items-center justify-center border-2 border-surface-container-lowest`;
        div.innerHTML = `<span class="material-symbols-outlined text-xs">${badge.icon}</span>`;
        badgesContainer.appendChild(div);
    });

    // Error banner
    if (error) {
        document.getElementById('errorBanner').classList.remove('hidden');
        document.getElementById('errorBannerText').textContent = error;
    }

    // Auto-submit reason
    if (reason && reason.includes('auto')) {
        const badge = document.querySelector('.inline-flex.items-center');
        if (badge) {
            badge.classList.remove('bg-secondary-container', 'text-on-secondary-container');
            badge.classList.add('bg-error-container', 'text-on-error-container');
            badge.querySelector('span:last-child')?.remove();
            const span = document.createElement('span');
            span.textContent = 'UJIAN DIHENTIKAN — ' + reason.toUpperCase();
            badge.appendChild(span);
        }
    }
}

function animateScore(target) {
    const el = document.getElementById('scoreValue');
    let current = 0;
    const duration = 1500;
    const start = performance.now();

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        current = Math.round(eased * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(update);
    }
    
    setTimeout(() => requestAnimationFrame(update), 600);
}

function getGreeting(score, nama) {
    if (score >= 90) return { title: `Luar Biasa,<br/>${nama}!`, desc: 'Hasil yang sangat membanggakan! Kamu menunjukkan kemampuan yang luar biasa.' };
    if (score >= 75) return { title: `Hebat,<br/>${nama}!`, desc: 'Hasil yang sangat baik! Terus pertahankan prestasi ini.' };
    if (score >= 60) return { title: `Bagus,<br/>${nama}!`, desc: 'Hasil yang cukup baik! Masih ada ruang untuk berkembang.' };
    if (score >= 40) return { title: `Tetap Semangat,<br/>${nama}!`, desc: 'Masih perlu belajar lebih giat. Jangan menyerah!' };
    return { title: `Jangan Menyerah,<br/>${nama}!`, desc: 'Terus berlatih dan belajar. Kamu pasti bisa!' };
}

function getScoreColor(score) {
    if (score >= 80) return '#6bff8f';
    if (score >= 60) return '#4ae176';
    if (score >= 40) return '#f59e0b';
    return '#ba1a1a';
}

function getScoreLabel(score) {
    if (score >= 90) return 'SEMPURNA';
    if (score >= 80) return 'SANGAT BAIK';
    if (score >= 70) return 'BAIK';
    if (score >= 60) return 'CUKUP';
    if (score >= 40) return 'KURANG';
    return 'PERLU BELAJAR';
}

function getProficiencyLevel(score) {
    if (score >= 90) return {
        label: 'Mahir',
        badges: [
            { icon: 'verified', bg: 'bg-primary-fixed' },
            { icon: 'local_library', bg: 'bg-secondary-fixed' },
            { icon: 'workspace_premium', bg: 'bg-tertiary-fixed' }
        ]
    };
    if (score >= 75) return {
        label: 'Terampil',
        badges: [
            { icon: 'verified', bg: 'bg-primary-fixed' },
            { icon: 'local_library', bg: 'bg-secondary-fixed' }
        ]
    };
    if (score >= 60) return {
        label: 'Berkembang',
        badges: [
            { icon: 'local_library', bg: 'bg-secondary-fixed' }
        ]
    };
    if (score >= 40) return {
        label: 'Dasar',
        badges: [
            { icon: 'school', bg: 'bg-surface-container-high' }
        ]
    };
    return {
        label: 'Pemula',
        badges: [
            { icon: 'emoji_events', bg: 'bg-surface-container-high' }
        ]
    };
}

document.addEventListener('DOMContentLoaded', init);
