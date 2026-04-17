// ============================================
// CBT Seleksi — Configuration
// SMP NU Assalafie Unggulan
// ============================================

export const CONFIG = {
  // Google Apps Script Web App URL
  // Replace with your deployed Apps Script URL
  API_URL: 'https://script.google.com/macros/s/AKfycbw2-BCCGBlMukSPXfTOZ0jOqXnbiHe6lDdPVNHFgWIJFGLUQ6xlSb4gw2aO-muQGUXA/exec',

  // Anti-cheating
  MAX_VIOLATIONS: 3,

  // Admin access
  ADMIN_PASSWORD: 'admin123',

  // Branding
  SCHOOL_NAME: 'SMP NU Assalafie Unggulan',
  APP_TITLE: 'CBT Seleksi',
  EXAM_TITLE: 'Ujian Seleksi Masuk',

  // Auto-refresh interval for admin dashboard (ms)
  AUTO_REFRESH_INTERVAL: 30000,

  // Default exam duration (minutes) — overridden by server settings
  DEFAULT_EXAM_DURATION: 60,
};
