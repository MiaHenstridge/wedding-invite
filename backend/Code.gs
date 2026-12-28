// RSVP receiver: runs inside your Google Sheet (setup steps: README.md in this folder).
// Visitors can only add replies through it; it never returns what others wrote.

const TAB = 'RSVP';
const MAX_PEOPLE = 4; // per reply, including the guest; same limit as in Rsvp.astro
const HEADERS = ['Thời gian', 'Họ và tên', 'Tham dự', 'Số người', 'Tên trên link', 'Loại link', 'Ngôn ngữ', 'Trạng thái'];
const PERSONAL = 'Cá nhân';
const LATEST = 'Mới nhất'; // the reply that counts
const OLD = 'Đã thay đổi'; // replaced by a newer reply from the same guest

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (e.postData.contents.length > 5000) return reply(false);
    const data = JSON.parse(e.postData.contents);
    if (data.website) return reply(true); // hidden field that only spam bots fill in

    const link = clean(data.link, 80);
    const type = !link ? 'Chung' : data.group === true ? 'Nhóm' : PERSONAL;
    const name = type === PERSONAL ? link : clean(data.name, 80); // personal links: always the name on the link
    const attending = data.attending === 'yes';
    const people = attending ? Number(data.people) : 0;
    if (!name || !['yes', 'no'].includes(data.attending)) return reply(false);
    if (attending && !(Number.isInteger(people) && people >= 1 && people <= MAX_PEOPLE)) return reply(false);

    lock.waitLock(15000); // two guests replying at once must not overwrite each other
    const sheet = getTab();
    markOlderReplies(sheet, name, link, type);
    sheet.appendRow([
      new Date(), text(name), attending ? 'Có' : 'Không', people,
      text(link), type,
      data.lang === 'en' ? 'EN' : 'VI', LATEST,
    ]);
    SpreadsheetApp.flush();
    return reply(true);
  } catch (err) {
    console.error(err); // visible under Executions in the Apps Script editor
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app address in a browser shows this, to confirm it is running.
function doGet() {
  return ContentService.createTextOutput('RSVP is running.');
}

function getTab() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName(TAB);
  if (!sheet) {
    sheet = file.insertSheet(TAB);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange('J1').setValue('Tổng số người tham dự');
    sheet.getRange('K1').setFormula('=SUMIFS(D2:D, H2:H, "' + LATEST + '")');
  }
  return sheet;
}

// Personal link: one reply per link. Group link: one reply per name in that group.
function markOlderReplies(sheet, name, link, type) {
  const count = sheet.getLastRow() - 1;
  if (count < 1) return;
  const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
  sheet.getRange(2, 1, count, HEADERS.length).getValues().forEach((row, i) => {
    const samePerson = same(row[4], link) && row[5] === type && (type === PERSONAL || same(row[1], name));
    if (row[7] === LATEST && samePerson) sheet.getRange(i + 2, 8).setValue(OLD);
  });
}

function clean(value, max) {
  return String(value == null ? '' : value).normalize('NFC').trim().slice(0, max);
}

// The leading ' makes Sheets store plain text, so nobody can send a formula. It is not displayed.
function text(value) {
  return value ? "'" + value : '';
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}
