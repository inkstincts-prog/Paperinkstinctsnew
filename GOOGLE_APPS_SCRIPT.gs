// ============================================================
// PAPERINKSTINCTS — Google Apps Script
// ============================================================
// HOW TO SET UP (takes 5 minutes):
//
// 1. Go to: https://script.google.com
// 2. Click "New Project"
// 3. Delete everything and paste this entire file
// 4. Click the save icon, name it "Paperinkstincts"
// 5. Click "Deploy" → "New Deployment"
// 6. Click the gear icon next to "Type" → select "Web App"
// 7. Set "Execute as" → Me
// 8. Set "Who has access" → Anyone
// 9. Click "Deploy" → copy the Web App URL
// 10. Paste that URL into your Vercel environment variable:
//     NEXT_PUBLIC_SHEET_URL = (your URL here)
// ============================================================

const SPREADSHEET_ID = ''; // Leave blank — script creates its own sheet
// OR paste your existing Google Sheet ID here if you have one

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = getOrCreateSpreadsheet();

    if (data.type === 'subscriber') {
      writeSubscriber(ss, data);
    } else if (data.type === 'thought') {
      writeThought(ss, data);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('Paperinkstincts backend is running ✦')
    .setMimeType(ContentService.MimeType.TEXT);
}

// ---- Get or create the spreadsheet ----
function getOrCreateSpreadsheet() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }

  // Check if we already created one and saved its ID
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('SHEET_ID');
  if (savedId) {
    return SpreadsheetApp.openById(savedId);
  }

  // Create a brand new spreadsheet
  const ss = SpreadsheetApp.create('Paperinkstincts — Responses');
  props.setProperty('SHEET_ID', ss.getId());

  // Set up Subscribers sheet
  const subSheet = ss.getActiveSheet();
  subSheet.setName('Subscribers');
  subSheet.getRange(1, 1, 1, 5).setValues([['Timestamp', 'Name', 'WhatsApp', 'Email', 'Source']]);
  subSheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#141428').setFontColor('#c4b5e8');

  // Set up Thoughts sheet
  const thoughtSheet = ss.insertSheet('Community Thoughts');
  thoughtSheet.getRange(1, 1, 1, 4).setValues([['Timestamp', 'Name', 'Topic', 'Thought']]);
  thoughtSheet.getRange(1, 1, 1, 4).setFontWeight('bold').setBackground('#141428').setFontColor('#c4b5e8');

  return ss;
}

// ---- Write a subscriber row ----
function writeSubscriber(ss, data) {
  let sheet;
  try {
    sheet = ss.getSheetByName('Subscribers');
    if (!sheet) sheet = ss.insertSheet('Subscribers');
  } catch (_) {
    sheet = ss.getSheets()[0];
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || '',
    data.whatsapp || '',
    data.email || '',
    'Paperinkstincts Website',
  ]);

  // Auto-resize columns
  sheet.autoResizeColumns(1, 5);
}

// ---- Write a community thought row ----
function writeThought(ss, data) {
  let sheet;
  try {
    sheet = ss.getSheetByName('Community Thoughts');
    if (!sheet) sheet = ss.insertSheet('Community Thoughts');
  } catch (_) {
    sheet = ss.getSheets()[1] || ss.getSheets()[0];
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.name || 'Anonymous',
    data.topic || '',
    data.thought || '',
  ]);

  sheet.autoResizeColumns(1, 4);
}
