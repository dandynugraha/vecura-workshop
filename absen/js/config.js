/* Settings for the attendance page.
   endpoint = the Google Apps Script web app URL (…/exec).
   The spreadsheet itself is NEVER referenced here: the script is bound to the
   sheet, so this file gives nobody a way to open it. */
window.VCF_CONFIG = {
  endpoint: 'PASTE_YOUR_APPS_SCRIPT_EXEC_URL_HERE',
  referral: 'MUHAMMADDANDY-VCF26',
  events: [
    { id: 'ppm18', label: 'PPM Baitul Ilmi — 18 Desember 2026',
      note: 'Sesi tatap muka di asrama', date: '2026-12-18', format: 'Offline' },
    { id: 'online23', label: 'Sesi online — 23 Desember 2026',
      note: 'Lewat Zoom, 09.00–12.00 WIB', date: '2026-12-23', format: 'Online' }
  ]
};
