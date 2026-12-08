/**
 * Konfigurasi Koneksi Database Google Apps Script (untuk Vercel / GitHub)
 *
 * Cara menggunakan:
 * 1. Deploy Code.gs di Google Apps Script sebagai Web App:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 2. Salin URL Web App (berakhiran /exec) ke GAS_API_URL di bawah ini.
 * 3. Ubah USE_GAS_API menjadi true.
 */
window.APP_CONFIG = {
  USE_GAS_API: false,
  GAS_API_URL: 'https://script.google.com/macros/s/PASTE_DEPLOYMENT_ID_ANDA/exec'
};
