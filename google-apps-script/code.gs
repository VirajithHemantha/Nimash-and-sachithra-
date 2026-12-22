/**
 * Nimash & Sachithra – Wedding RSVP + Wishes
 * Saves website submissions into two separate tabs, "RSVP" and "Wishes".
 * Tabs and headers are created automatically.
 */
const SPREADSHEET_ID = '1my8ZJcKu7l03Y3NMt_xM_bA-MJ9vLZ-rcOc_o13F4Ks';
const TIME_ZONE = 'Asia/Colombo';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Guest Name', 'Attendance'],
    widths: [170, 260, 160],
    color: '#7a1f2b',
    toRow: function (data) {
      const answers = { accept: 'Attending', decline: 'Not Attending' };
      if (!answers[data.status]) throw new Error('Invalid attendance answer');
      return [required(data.name, 'Name', 150), answers[data.status]];
    },
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Guest Name', 'Wish'],
    widths: [170, 260, 520],
    color: '#225740',
    toRow: function (data) {
      return [required(data.name, 'Name', 150), required(data.message, 'Wish', 2000)];
    },
  },
};

/** Run this once from the editor: it asks for permission and creates both tabs. */
function setup() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet(spreadsheet, SHEETS[key]);
  });
}

/** Receives a submission from the invitation website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const params = (e && e.parameter) || {};
    const key = String(params.sheet || '').toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(SHEETS, key)) {
      throw new Error('Invalid sheet. Use rsvp or wishes.');
    }
    const config = SHEETS[key];
    const row = config.toRow(JSON.parse(params.payload || '{}'));

    // Guests may submit at the same moment; write one at a time.
    lock.waitLock(20000);
    const sheet = getOrCreateSheet(SpreadsheetApp.openById(SPREADSHEET_ID), config);
    const timestamp = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');
    sheet.appendRow([timestamp].concat(row));
    SpreadsheetApp.flush();

    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

/** Open the Web App URL in a browser to check that the deployment works. */
function doGet() {
  return jsonResponse({ ok: true, message: 'Wedding RSVP and Wishes service is running.' });
}

function getOrCreateSheet(spreadsheet, config) {
  const sheet = spreadsheet.getSheetByName(config.name) || spreadsheet.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, config.headers.length)
      .setValues([config.headers])
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground(config.color);
    sheet.setFrozenRows(1);
    config.widths.forEach(function (width, i) {
      sheet.setColumnWidth(i + 1, width);
    });
  }
  return sheet;
}

/** Trims and limits text, and stops guest input from running as a formula. */
function required(value, label, maxLength) {
  const text = String(value === null || value === undefined ? '' : value).trim().slice(0, maxLength);
  if (!text) throw new Error(label + ' is required');
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
