# Wedding Invitation — React + Vite

An interactive, fully responsive web-based wedding invitation built with **React**, **Vite**, and **standard CSS animations**.

## Features

- **Interactive 3D Envelope Landing Fold**: Tactile wax-sealed paper envelope that smoothly hinges open on click or keyboard activation, sliding out the initial invitation card displaying *"You are invited"* and the couple's names.
- **Full-Screen Hero Backdrop & Live Countdown**: High-resolution backdrop photography with a slow CSS Ken Burns animation and a live dynamic countdown timer ticking down to the wedding day.
- **Couple Details & Order of Events**: Family honors, welcome note, core event summary strip, and wedding day timeline.
- **High-Resolution Photo Gallery & Lightbox**: Responsive editorial masonry gallery with an accessible native `<dialog>` lightbox modal supporting keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`).
- **Dress Code & Color Palette**: Attire guidelines (*For Her*, *For Him*, *Kindly Note*) and a tactile wedding color palette swatch showcase.
- **Venue & Interactive Google Maps**: Embedded Google Map pointing to the wedding venue alongside valet/travel notes, directions link, and one-click address copy.
- **Custom RSVP Form (Google Sheets via Google Apps Script)**: Collects Guest Name, Number of Attendees (including the primary guest), and an optional Personal Message, submitting directly to Google Sheets.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customizing Couple & Event Details

Edit `src/config/weddingConfig.js` to customize:
- Groom & bride names, parent credits, and welcome message
- Wedding date & timezone (`event.isoDate`) for the live countdown
- Order of events timeline
- Hero and gallery photos (replace files in `public/images/`)
- Dress code text and color swatches
- Venue address and Google Maps embed URL

## Connecting the RSVP Form to Google Sheets

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet.
2. Go to **Extensions → Apps Script**.
3. Copy and paste the contents of `google-apps-script/Code.gs` into the script editor and save.
4. Click **Deploy → New deployment**, choose **Web app**:
   - **Execute as**: Me
   - **Who has access**: Anyone
5. Authorize and copy the resulting Web App URL (ending in `/exec`).
6. Copy `.env.example` to `.env` and set:
   ```env
   VITE_RSVP_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```
   (Or paste the URL directly into `rsvp.appsScriptUrl` in `src/config/weddingConfig.js`.)
