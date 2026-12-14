/**
 * Amforge India: quote form backend (Google Apps Script).
 *
 * Lives inside the Google Sheet that collects the requests (Extensions > Apps Script).
 * The website posts each request here. This script:
 *   1. gives it the next RFQ number (RFQ-YYMM-1001, 1002, ...)
 *   2. saves the attachments (up to 2 files) to a Drive folder
 *   3. adds a row to the "Requests" tab
 *   4. emails an alert to sales (files attached, reply goes straight to the buyer)
 *   5. emails the buyer a copy with their RFQ number
 * Setup steps: SETUP.md next to this file.
 */

// ---------- settings ----------
var ALERT_TO = ''; // who gets the new-request alert. Empty = the Google account that owns this script. Comma-separate several.
var REPLY_TO = 'sales@amforge.in'; // where buyers' replies to their copy go
var FROM_NAME = 'Amforge India';
var PHONE = '+91 98200 39662';
var SITE_URL = 'https://amforge.in';
var FIRST_NUMBER = 1001; // RFQ numbers count up from here
var MAX_FILES = 2; // same limits as the website form
var MAX_FILE_BYTES = 10 * 1024 * 1024; // per file
var SHEET_NAME = 'Requests';
var FOLDER_NAME = 'Amforge RFQ attachments';
var TZ = 'Asia/Kolkata';

var COLUMNS = [
  'Received', 'RFQ number', 'Name', 'Company', 'Email', 'Phone / WhatsApp', 'Part / drawing ref', 'Quantity',
  'Material', 'Supply condition', 'Inspection', 'Message', 'Attachments', 'Status', 'Notes',
];
var FIELDS = ['name', 'company', 'email', 'phone', 'part', 'quantity', 'material', 'supply', 'inspection', 'message'];
var LABELS = {
  name: 'Name', company: 'Company', email: 'Email', phone: 'Phone / WhatsApp', part: 'Part / drawing ref',
  quantity: 'Quantity', material: 'Material', supply: 'Supply condition', inspection: 'Inspection', message: 'Message',
};

// ---------- web app ----------

function doGet() {
  return ContentService.createTextOutput('Amforge RFQ endpoint is running.');
}

function doPost(e) {
  try {
    var req = JSON.parse(e.postData.contents);

    // Bots: the hidden "website" field is filled in, or the form was sent within 3 seconds of opening.
    // Answer like a success so they move on, but save nothing.
    if (req.website || Number(req.elapsedMs || 0) < 3000) {
      return json_({ ok: true, rfq: 'RFQ-' + yymm_(new Date()) + '-0000' });
    }

    var f = clean_(req);
    if (!f.name || !f.company || !f.part || !f.quantity || (!f.email && !f.phone)) {
      return json_({ ok: false, error: 'missing fields' });
    }

    var now = new Date();
    var rfq = nextNumber_(now);
    var notes = [];

    var files = saveFiles_(req.files, rfq, notes);

    var sh = sheet_();
    sh.appendRow([
      Utilities.formatDate(now, TZ, 'yyyy-MM-dd HH:mm'), rfq,
      cell_(f.name), cell_(f.company), cell_(f.email), cell_(f.phone), cell_(f.part), cell_(f.quantity),
      cell_(f.material), cell_(f.supply), cell_(f.inspection), cell_(f.message),
      files.map(function (x) { return x.url; }).join('\n'), 'New', '',
    ]);
    var row = sh.getLastRow();

    try {
      sendAlert_(rfq, f, files);
    } catch (err) {
      notes.push('Alert email failed: ' + err);
    }
    if (f.email) {
      try {
        sendCopy_(rfq, f, files);
      } catch (err) {
        notes.push('Buyer copy failed: ' + err);
      }
    }
    if (notes.length) sh.getRange(row, COLUMNS.length).setValue(notes.join(' | '));

    return json_({ ok: true, rfq: rfq });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server' });
  }
}

// ---------- run these from the editor ----------

/** Run once after pasting: asks for permissions, creates the Requests tab and the Drive folder. */
function setup() {
  PropertiesService.getScriptProperties().setProperty('sheetId', SpreadsheetApp.getActiveSpreadsheet().getId());
  sheet_();
  folder_();
  console.log('Ready. Alerts go to: ' + alertTo_());
}

/** Sends one fake request through the whole flow (row + both emails go to you). */
function testRequest() {
  var me = Session.getEffectiveUser().getEmail();
  var out = doPost({
    postData: {
      contents: JSON.stringify({
        name: 'Test Buyer', company: 'Test Co', email: me, phone: '+91 90000 00000', part: 'Test flange, DWG 1 Rev A',
        quantity: '10 pcs', material: 'F316L', supply: 'Rough-machined', inspection: 'EN 10204 3.1',
        message: 'Test from the script editor. Delete this row.', elapsedMs: 10000,
        files: [
          { name: 'test-drawing.txt', type: 'text/plain', data: Utilities.base64Encode('test drawing') },
          { name: 'test-spec.txt', type: 'text/plain', data: Utilities.base64Encode('test spec') },
        ],
      }),
    },
  });
  console.log(out.getContent());
}

// ---------- helpers ----------

function clean_(req) {
  var f = {};
  FIELDS.forEach(function (k) {
    f[k] = String(req[k] == null ? '' : req[k]).trim().slice(0, k === 'message' ? 3000 : 300);
  });
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) {
    f.message = (f.message ? f.message + '\n' : '') + '(Email given: ' + f.email + ')';
    f.email = '';
  }
  return f;
}

/** Stop the Sheet treating buyer text as a formula (and keep "+91..." phone numbers as text). */
function cell_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function yymm_(d) {
  return Utilities.formatDate(d, TZ, 'yyMM');
}

function nextNumber_(now) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var props = PropertiesService.getScriptProperties();
    var n = Number(props.getProperty('lastNumber') || FIRST_NUMBER - 1) + 1;
    props.setProperty('lastNumber', String(n));
    return 'RFQ-' + yymm_(now) + '-' + n;
  } finally {
    lock.releaseLock();
  }
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('sheetId'));
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(COLUMNS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sh;
}

function folder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('folderId');
  if (id) {
    try {
      return DriveApp.getFolderById(id);
    } catch (err) {
      // folder deleted: make a new one
    }
  }
  var folder = DriveApp.createFolder(FOLDER_NAME);
  props.setProperty('folderId', folder.getId());
  return folder;
}

/** Saves each attachment to Drive. A file that can't be saved is noted on the row and the rest carry on. */
function saveFiles_(files, rfq, notes) {
  var saved = [];
  (Array.isArray(files) ? files : []).slice(0, MAX_FILES).forEach(function (file) {
    try {
      if (!file || !file.data) return;
      var bytes = Utilities.base64Decode(file.data);
      if (bytes.length > MAX_FILE_BYTES) throw new Error('over 10 MB');
      var original = String(file.name || 'attachment');
      var name = rfq + ' - ' + original.replace(/[\\/:*?"<>|]/g, '_').slice(0, 120);
      var blob = Utilities.newBlob(bytes, file.type || 'application/octet-stream', name);
      var url = folder_().createFile(blob).getUrl();
      saved.push({ blob: blob, url: url, name: name, original: original });
    } catch (err) {
      notes.push('File not saved (' + (file && file.name) + '): ' + err);
    }
  });
  return saved;
}

function alertTo_() {
  return ALERT_TO || Session.getEffectiveUser().getEmail();
}

function details_(f) {
  return FIELDS.filter(function (k) {
    return f[k];
  })
    .map(function (k) {
      return k === 'message' ? LABELS[k] + ':\n' + f[k] : LABELS[k] + ': ' + f[k];
    })
    .join('\n');
}

function sendAlert_(rfq, f, files) {
  var sheetUrl = sheet_().getParent().getUrl();
  var body = [
    'New quote request from the website.',
    '',
    'RFQ number: ' + rfq,
    details_(f),
    '',
    files.length
      ? 'Attachments (also attached to this email):\n' + files.map(function (x) { return x.original + ': ' + x.url; }).join('\n')
      : 'Attachments: none',
    'All requests: ' + sheetUrl,
    '',
    f.email ? 'Reply to this email to answer the buyer directly.' : 'No email given: contact the buyer by phone / WhatsApp.',
  ].join('\n');
  var opts = { name: FROM_NAME + ' website' };
  if (f.email) opts.replyTo = f.email;
  if (files.length) opts.attachments = files.map(function (x) { return x.blob; });
  MailApp.sendEmail(alertTo_(), 'New request ' + rfq + ': ' + f.company + ' · ' + f.part, body, opts);
}

function sendCopy_(rfq, f, files) {
  var body = [
    'Dear ' + f.name + ',',
    '',
    'Thank you for your request for quotation. Your RFQ number is ' + rfq + '. Please quote it in any follow-up.',
    '',
    'Our sales team will review your request and reply by email.',
    '',
    'Your request',
    '------------',
    details_(f),
    files.length
      ? 'Attachments received: ' + files.map(function (x) { return x.original; }).join(', ')
      : 'Attachments: none. You can reply to this email with your drawings.',
    '',
    'Amforge India',
    'Steel forgings and CNC-machined components, Mumbai',
    REPLY_TO + ' · ' + PHONE,
    SITE_URL,
  ].join('\n');
  MailApp.sendEmail(f.email, 'Request received: ' + rfq + ' · Amforge India', body, { name: FROM_NAME, replyTo: REPLY_TO });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
