# সুমন ও মোনালিসার শুভ বিবাহ · Digital wedding card

A responsive React (Vite) wedding invitation in Bengali.

Guests tap a red envelope sealed with paan leaves to open it. The letter slides out and the card unfolds. It has these sections:

1. **Hero**: swinging marigold toran, prajapati with chandan dots, a faint alpona behind the
   "শুভ বিবাহ" title (brush-wipe reveal and a soft gold shine), the date as a red ticket, an
   alpona floor strip with kalash and shankha, and banana plants on wide screens.
2. **পাত্র ও পাত্রী**: arch photo frames whose green khorkhori shutters swing open as you scroll, with a knotted gaatchhora between them.
3. **শুভ দিনক্ষণ**: scratch the paan leaf to reveal the date, with confetti and a live Bengali-digit countdown.
4. **মনের কথা**: polaroids that fan out, and a letter that appears word by word.
5. **দুটি শুভ দিন**: the wedding and bou-bhat event cards.
6. **ছবির অ্যালবাম**: an even grid of same-size photos (2 across on phones, 3 on bigger screens),
   each with a Bengali title and line, and a tap-to-enlarge viewer (swipe or arrow keys).
   Each photo's `pos` in `card.js` picks which part stays in its tile.
7. **নিজ বাসভবন**: the bride's alta footprints walking in, address, Google Maps button,
   copy-address button, an illustrated route map, and train/bus directions.
8. **Kolkata scene**: Howrah Bridge at sunset with yellow Ambassador taxis and a bus crossing, a tram on the
   riverside road, a country boat on the Hooghly, kites, birds, and the Victoria Memorial and Shaheed Minar.
9. **শেষ কথা**: closing photo with শাঁখা-পলা and সিঁদুর কৌটো, the closing quote and an alpona border.

Across the card (designed mobile-first; most guests open it on a phone):

- **Quick-jump bar**: after the hero, a small bar at the bottom jumps to তারিখ, অনুষ্ঠান,
  ছবি and ঠিকানা, and highlights the section on screen.
- **Props**: kalka saree-border bands (পাড়) at the bottom of the bride/groom, date and events
  sections, marigold swags across the top of the events and album sections, gold kalka
  corners on the bride/groom and event cards, and kola pata (banana leaf) sprays with a
  jasmine garland at the hero corners and beside the letter.
- **Biye-bari touches**: twinkling টুনি বাল্ব across the top of the bride/groom and closing
  sections, রজনীগন্ধার মালা either side of the closing photo, a জোড়া মাছ medallion between
  the wedding and bou-bhat cards, and a পালকি with two bearers walking through the Kolkata scene.
- **Tap anywhere**: prajapati butterflies flutter up and marigold, jasmine, red jaba and rose
  petals burst out. (Taps on the scratch card and the photo viewer are left alone.)
- **Bengali motifs**: a prajapati emblem over the mantra, kalka (paisley) dividers under every
  heading and on the hero corners, a white alpona border on a red-oxide floor strip, a faint
  alpona behind the envelope, and sola topor / mukut on the groom's and bride's cards.

## Run it

```bash
npm install
npm run dev        # http://localhost:5180
```

## Build for hosting

```bash
npm run build      # output in dist/
npm run preview    # check the built site locally
```

Upload the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, Firebase Hosting).
The build uses relative paths, so it also works from a sub-folder.

After deploying, open `index.html` and change `og:image` to the full `https://…/og-cover.jpg`
URL so WhatsApp shows the photo in the link preview.

## Change the content

All words, dates, photos and links are in **`src/data/card.js`**. Nothing else needs editing.

- **Groom's family details**: fill in `families.groom.details` (`পিতা`, `মাতা`, `নিবাস`).
  Rows left as `''` are hidden.
- **Lagna time**: set `date.lagna` and the `time` of each event. If you also set
  `date.countdownTo` to the exact time (for example `'2027-02-22T20:15:00+05:30'`), the
  countdown runs to the lagna instead of the start of the day.
- **Phone number**: set `venue.phone` (for example `'+919876543210'`) to show a "ফোন করুন" button.
- **Photos**: put files in `src/assets/photos/` and import them at the top of `card.js`.
  Keep `w`/`h` equal to the real pixel size so the page does not jump while images load.
  Each photo also has a 720px-wide `small` copy that phones load for the small tiles; make one with
  `ffmpeg -i photo.jpg -vf "scale=720:-2:flags=lanczos" -q:v 7 photo-720.jpg`.
- **Music**: put a song at `public/music.mp3`. It starts softly when the envelope is opened,
  and a round button (bottom right) turns it on and off. With no file, the button stays hidden.

## Project layout

```
src/
  data/card.js            all content
  App.jsx                 page order, envelope → card hand-off
  components/
    Envelope.jsx          opening animation
    Hero.jsx              toran, title, petals
    Families.jsx          bride & groom cards
    DateReveal.jsx        paan scratch card, countdown, confetti
    Letter.jsx            polaroids + word-by-word letter
    Events.jsx            event cards
    Gallery.jsx           photo grid + lightbox
    QuickNav.jsx          bottom jump bar
    ToniLights.jsx        twinkling fairy lights
    Venue.jsx, RouteMap.jsx
    KolkataScene.jsx      Howrah Bridge scene
    Closing.jsx
    art/Art.jsx           all hand-drawn SVG art (kalash, shankha, diya, paan, kalka,
                          prajapati, alpona border, topor, mukut, icons)
  lib/                    GSAP setup, petals, alpona, music, petal trail, tap burst
  styles/global.css       all styles, mobile first
```

Animations use GSAP + ScrollTrigger. People who set "reduce motion" on their phone still
get the animations, only softer and slower.
