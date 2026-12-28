# Vikash Birthday Website (30 December 2026 • 12:00 AM IST)

A private-feel, responsive birthday wish website crafted with **HTML, CSS, and JavaScript** featuring:

- **Midnight Time-Lock (30 December 2026, 12:00 AM IST)** with live Days / Hours / Minutes / Seconds countdown and automatic unlock + gold confetti reveal.
- **English ↔ Hindi (`EN | हिंदी`) Translation Button** that instantly switches every section, wish, letter, countdown label, lightbox caption, and player label (saved in `localStorage`).
- **4 Uploaded Photos in Premium Cards** with smooth hover animations and fullscreen lightbox viewer.
- **Dual MP3 Audio Player** (`music/song.mp3` & `music/song1.mp3`) with Play/Pause, Next/Prev, Track 1/2 quick switcher, seek bar, mute toggle, and auto-advance.
- **Interactive Birthday Cake** where blowing out the candles triggers smoke wisps, celebratory gold/crimson confetti, and a hidden blessing message.

---

## Project Structure

```text
Birthday-vikash/
├── index.html
├── styles.css
├── script.js
├── images/
│   ├── poster-hero.jpg
│   ├── vikash-full.jpg
│   ├── vikash-smile.jpg
│   └── best-friend.jpg
└── music/
    ├── song.mp3        ← Replace with your 1st MP3 song
    ├── song1.mp3       ← Replace with your 2nd MP3 song
    └── README.md
```

---

## Adding Your 2 Songs

Replace the empty placeholder files inside `music/` with your favorite MP3s using these exact filenames:
- `music/song.mp3`
- `music/song1.mp3`

---

## Preview Before 30 December (Owner Only)

Public visitors see the locked countdown screen until **30 December 2026 at 12:00 AM IST**.  
To preview the full website right now:

1. Click **"Owner Preview Passcode"** at the bottom of the lock card and enter **`3012`** (default: `DDMM` of 30 December), **OR**
2. Open `index.html?preview=true`.

To disable the preview bypass completely before sharing, open `script.js` and change:

```js
enablePreview: false,
```
