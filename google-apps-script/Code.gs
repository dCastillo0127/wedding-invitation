/**
 * Google Apps Script backend for the Wedding Invitation RSVP Form.
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet (e.g., "Wedding RSVPs").
 * 2. In the menu, click Extensions -> Apps Script.
 * 3. Delete any starter code and paste the entire contents of this file.
 * 4. Click Save (Ctrl+S), then click Deploy -> New deployment.
 * 5. Select type: "Web app".
 *    - Description: "Wedding RSVP Endpoint"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Click Deploy, authorize permissions, and copy the resulting Web App URL
 *    (it ends with /exec).
 * 7. Paste that URL into `.env` as `VITE_RSVP_APPS_SCRIPT_URL=...`
 *    or directly into `src/config/weddingConfig.js` under `rsvp.appsScriptUrl`.
 */

const SHEET_NAME = 'RSVPs';

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp',
      'Guest Name',
      'Number of Attendees',
      'Personal Message',
    ]);
    const headerRange = sheet.getRange(1, 1, 1, 4);
    headerRange.setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function createJsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    let data = {};

    if (e && e.postData && e.postData.contents) {
      const contentType = (e.postData.type || '').toLowerCase();
      if (contentType.indexOf('application/json') !== -1 || contentType.indexOf('text/plain') !== -1) {
        data = JSON.parse(e.postData.contents);
      } else if (e.parameter) {
        data = e.parameter;
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const guestName = String(data.guestName || '').trim();
    const attendeesRaw = Number(data.attendees);
    const attendees = Number.isFinite(attendeesRaw)
      ? Math.max(1, Math.min(20, Math.floor(attendeesRaw)))
      : 1;
    const message = String(data.message || '').trim();

    if (!guestName) {
      return createJsonResponse_({
        status: 'error',
        message: 'Guest Name is required.',
      });
    }

    const sheet = getOrCreateSheet_();
    const submittedAt = new Date();

    sheet.appendRow([submittedAt, guestName, attendees, message]);

    return createJsonResponse_({
      status: 'success',
      message: 'RSVP recorded successfully.',
      data: {
        timestamp: submittedAt.toISOString(),
        guestName: guestName,
        attendees: attendees,
        message: message,
      },
    });
  } catch (err) {
    return createJsonResponse_({
      status: 'error',
      message: err && err.message ? err.message : 'Unable to save RSVP.',
    });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return createJsonResponse_({
    status: 'ok',
    service: 'Wedding RSVP Google Apps Script Endpoint',
  });
}
