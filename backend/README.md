# RSVP and guestbook storage

GitHub Pages only serves static files, so replies and guestbook messages go to a Google Sheet through a small
Apps Script web app (`Code.gs`). It is not part of the site build.

## Set up

1. Create a Google Sheet at https://sheets.new and name it, for example "RSVP đám cưới".
2. In the sheet: **Extensions > Apps Script**. Delete the sample code, paste all of `Code.gs`, and save.
3. **Deploy > New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy** and approve the access request. Google may warn that the app is not verified,
   because you wrote it yourself: choose **Advanced > Go to (project name)**.
5. Copy the **Web app URL** (it ends in `/exec`). Opening it should show "RSVP is running."
6. Paste it into `rsvp.endpoint` in `src/data/wedding.ts`.
7. Run `npm run dev`, send a test reply, and check that it appears in the sheet's "RSVP" tab.
   Delete the test row, then commit and push.

"Anyone" lets guests reply without a Google account. It does not share the sheet.

## The sheet

- Every reply is kept. When a guest replies again, the earlier row becomes "Đã thay đổi" and only the "Mới nhất" row counts.
- Personal links: one reply counts per link, so give every guest a different name in `?to=`
  ("Anh Minh (Hà Nội)", not two links with "Anh Minh").
- Two people with the same name in one group look like one person replying twice. Both rows are kept:
  change the status back to "Mới nhất" by hand.
- K1 is the total number of people attending.
- Do not rename the tab or move its columns.

## The guestbook

- Messages go to the "Lưu bút" tab, created when the first message arrives.
- New messages are hidden. Tick "Hiển thị trên thiệp" to show one on the invite, untick to hide it again.
  Guests see the change the next time they open the page; the site does not need a new build.
- To keep all messages private, leave every box unticked.
- Do not rename the tab or move its columns.

## Changing the script later

Paste the new code, then **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy**.
This keeps the same URL. "New deployment" would create a different one.
