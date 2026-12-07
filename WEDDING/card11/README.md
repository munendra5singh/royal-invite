# Royal Wedding Invitation & Interactive Scrapbook

An ultra-luxury Royal Indian Wedding Invitation experience featuring a cinematic video entrance, interactive 3D page-turning keepsake scrapbook, live countdown, ceremony itinerary, photo & film gallery, venue guide, WhatsApp-ready RSVP system, and guest wishes wall.

## Quick Customization (`config/wedding.config.js`)

All wedding details live in a single centralized file: [`config/wedding.config.js`](config/wedding.config.js).

1. **Couple & Family Details**: Replace `[Bride Name]`, `[Groom Name]`, parents' names, hometowns, and biographies under `couple` and `families`.
2. **Wedding Date & Live Countdown**:
   - Set `wedding.displayDate` (e.g., `"20 · February · 2027"`).
   - Set `wedding.ceremonyDateISO` in ISO-8601 format (e.g., `"2027-02-20T18:30:00+05:30"`). When left blank (`""`), the countdown runs a live 60-day preview timer.
3. **Venue & Google Maps**:
   - Update `venue.name`, `venue.fullAddress`, `venue.travelLogistics`, and `venue.nearbyStays`.
   - Paste your Google Maps Share link into `venue.googleMapsDirectionsUrl` and your Google Maps iframe `src` into `venue.googleMapsEmbedUrl`.
4. **Background Music**:
   - By default, the site uses a built-in Web Audio API *Raag Yaman* ambient synthesizer (`js/audio.js`).
   - To use your own MP3 track, place it at `assets/audio/royal-shehnai.mp3` and set `media.music.src` to `"assets/audio/royal-shehnai.mp3"`.
5. **RSVP & WhatsApp Integration**:
   - Set `rsvp.whatsappNumber` in international digits without `+` (e.g., `"9198XXXXXXXX"`).
   - **Optional Remote Backend (`rsvp.apiEndpoint`)**:
     - **Formspree**: Create a form at [formspree.io](https://formspree.io), copy your endpoint (e.g., `https://formspree.io/f/your-id`), and paste it into `rsvp.apiEndpoint`.
     - **Google Apps Script (Google Sheets)**: Deploy a Google Apps Script `doPost(e)` web app that parses `JSON.parse(e.postData.contents)` and appends a row to your Google Sheet, then paste the `/exec` URL into `rsvp.apiEndpoint`.
     - When `rsvp.apiEndpoint` is left blank (`""`), the RSVP form validates inputs, stores a local preview on the guest's device, and prepares a formatted WhatsApp RSVP message—never claiming data was saved to a remote server.

## Project Structure

- `index.html` / `royal_wedding_scrapbook.html` — Main semantic entry pages (works over both `http://` and `file://`).
- `config/wedding.config.js` — Centralized configuration for all names, dates, events, scrapbook spreads, photos, venue, and RSVP settings.
- `css/tokens.css`, `base.css`, `animations.css`, `scrapbook.css`, `sections.css` — Modular royal burgundy, deep maroon, champagne gold, antique gold, and ivory styling.
- `js/audio.js`, `intro.js`, `countdown.js`, `scrapbook.js`, `gallery.js`, `rsvp.js`, `main.js` — Modular interactive controllers.
- `assets/images/` — Curated high-resolution wedding portraits, palace architecture, and ceremony photography.
- `gemini_generated_video_f1a6e87a.mp4` — Cinematic royal palace doors opening film.
