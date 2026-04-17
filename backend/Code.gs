// =============================================
// CBT Seleksi — Google Apps Script Backend
// SMP NU Assalafie Unggulan
// =============================================
//
// SETUP:
// 1. Buat Google Spreadsheet baru
// 2. Buat 3 sheet: "Soal", "Hasil", "Pengaturan"
// 3. Sheet "Soal" — kolom: No | Soal | A | B | C | D | Jawaban
//    (Jawaban berisi huruf: A, B, C, atau D)
// 4. Sheet "Hasil" — kolom: Timestamp | Nama | Sekolah | Skor | Durasi | JawabanBenar | TotalSoal
//    (biarkan kosong, akan diisi otomatis)
// 5. Sheet "Pengaturan" — kolom: Key | Value
//    Isi row pertama: durasi | 60
//    Isi row kedua:   password | admin123
// 6. Buka Extensions > Apps Script
// 7. Paste kode ini, simpan
// 8. Deploy > New deployment > Web app
//    Execute as: Me
//    Who has access: Anyone
// 9. Copy URL dan paste ke js/config.js
// =============================================

const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();

function doGet(e) {
  try {
    const type = e.parameter.type;
    
    if (type === 'soal') {
      return getQuestions();
    } else if (type === 'hasil') {
      return getResults();
    } else if (type === 'pengaturan') {
      return getSettings();
    }
    
    return jsonResponse({ error: 'Invalid type parameter' }, 400);
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    // Handle settings update
    if (data.type === 'pengaturan') {
      return updateSetting(data.key, data.value);
    }
    
    // Handle exam submission
    return submitExam(data);
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

// ─── GET Questions ────────────────────────
function getQuestions() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Soal');
  if (!sheet) return jsonResponse({ error: 'Sheet "Soal" not found' }, 404);
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0]; // No | Soal | A | B | C | D | Jawaban
  
  const soal = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row[1]) continue; // skip empty rows
    
    soal.push({
      no: row[0] || i,
      soal: row[1],
      a: row[2],
      b: row[3],
      c: row[4],
      d: row[5],
      // NOTE: jawaban (correct answer) is NOT sent to client
      // Scoring happens server-side in submitExam()
    });
  }
  
  return jsonResponse({ soal: soal });
}

// ─── GET Results ──────────────────────────
function getResults() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Hasil');
  if (!sheet) return jsonResponse({ error: 'Sheet "Hasil" not found' }, 404);
  
  const data = sheet.getDataRange().getValues();
  
  const hasil = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row[1]) continue; // skip empty rows
    
    hasil.push({
      timestamp: row[0] ? Utilities.formatDate(new Date(row[0]), 'Asia/Jakarta', 'yyyy-MM-dd HH:mm:ss') : '',
      nama: row[1],
      sekolah: row[2],
      skor: Number(row[3]) || 0,
      durasi: Number(row[4]) || 0,
      benar: Number(row[5]) || 0,
      totalSoal: Number(row[6]) || 0,
    });
  }
  
  return jsonResponse({ hasil: hasil });
}

// ─── GET Settings ─────────────────────────
function getSettings() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Pengaturan');
  if (!sheet) return jsonResponse({ durasi: 60 });
  
  const data = sheet.getDataRange().getValues();
  const settings = {};
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0]) {
      settings[data[i][0]] = data[i][1];
    }
  }
  
  return jsonResponse({
    durasi: Number(settings['durasi']) || 60,
  });
}

// ─── POST Submit Exam ─────────────────────
function submitExam(data) {
  const { nama, sekolah, jawaban, durasi, totalSoal } = data;
  
  if (!nama || !sekolah || !jawaban) {
    return jsonResponse({ error: 'Missing required fields' }, 400);
  }
  
  // Get correct answers from Soal sheet
  const soalSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Soal');
  if (!soalSheet) return jsonResponse({ error: 'Sheet "Soal" not found' }, 404);
  
  const soalData = soalSheet.getDataRange().getValues();
  
  // Build answer key: question number → correct answer index (0-3)
  const answerKey = {};
  for (let i = 1; i < soalData.length; i++) {
    const no = soalData[i][0] || i;
    const jawab = String(soalData[i][6]).toUpperCase().trim();
    const answerIndex = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 }[jawab];
    answerKey[no] = answerIndex !== undefined ? answerIndex : -1;
  }
  
  // Calculate score
  let benar = 0;
  let total = jawaban.length;
  
  jawaban.forEach(j => {
    if (j.jawaban >= 0 && answerKey[j.no] !== undefined && j.jawaban === answerKey[j.no]) {
      benar++;
    }
  });
  
  const skor = total > 0 ? Math.round((benar / total) * 100) : 0;
  
  // Save to Hasil sheet
  const hasilSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Hasil');
  if (!hasilSheet) return jsonResponse({ error: 'Sheet "Hasil" not found' }, 404);
  
  hasilSheet.appendRow([
    new Date(),          // Timestamp
    nama,                // Nama
    sekolah,             // Sekolah
    skor,                // Skor
    durasi || 0,         // Durasi (menit)
    benar,               // Jawaban Benar
    totalSoal || total,  // Total Soal
  ]);
  
  return jsonResponse({
    skor: skor,
    benar: benar,
    total: total,
  });
}

// ─── POST Update Setting ──────────────────
function updateSetting(key, value) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Pengaturan');
  if (!sheet) return jsonResponse({ error: 'Sheet "Pengaturan" not found' }, 404);
  
  const data = sheet.getDataRange().getValues();
  let found = false;
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === key) {
      sheet.getRange(i + 1, 2).setValue(value);
      found = true;
      break;
    }
  }
  
  if (!found) {
    sheet.appendRow([key, value]);
  }
  
  return jsonResponse({ success: true, key: key, value: value });
}

// ─── Helper: JSON Response ────────────────
function jsonResponse(data, statusCode) {
  const output = ContentService.createTextOutput(JSON.stringify(data));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}
