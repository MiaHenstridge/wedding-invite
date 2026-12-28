# RSVP and guestbook storage

GitHub Pages only serves static files, so RSVPs and wishes must be stored elsewhere.

Suggested: a Google Sheet with an Apps Script web app in front of it. It is free,
and both families can read the responses in the Sheet.

- Put the script source here as `Code.gs`. It is not part of the site build.
- The web app URL is visible to every visitor. The script must validate input
  and must only ever return approved wishes, never RSVP data.
