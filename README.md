<div align="center">

# Happy Birthday, Vikash

**A birthday wish from Harsh for Vikash — midnight-locked surprise built with pure HTML, CSS & JavaScript.**

`30 December 2026 • 12:00 AM IST` · `English ↔ हिंदी` · `Auto-Play Random Soundtrack` · `Responsive Premium Cards`

</div>

---

## Highlights

| Feature | Details |
| :--- | :--- |
| **Midnight Time-Lock** | Stays sealed behind a live `Days : Hours : Minutes : Seconds` countdown until **30 December 2026 at 12:00 AM IST**. Unlocks automatically with a gold confetti burst. |
| **Auto-Play Random Song** | The moment the lock opens on 30 December at midnight, the website **randomly picks** either `music/song.mp3` or `Happy Birthday — Shanky Goswami (music/)` and starts playing it automatically (with seamless tap-anywhere fallback if a browser blocks unmuted autoplay). |
| **English ↔ Hindi Toggle** | Instant `EN \| हिंदी` switch in the top header translates every heading, countdown label, wish card, letter, cake prompt, lightbox caption, and player status — saved in `localStorage`. |
| **3 Photos in Editorial Cards** | Hero birthday poster card (`poster-hero.jpg`) with subtle 3D tilt, 2 solo portrait memory cards of Vikash (`vikash-full.jpg`, `vikash-smile.jpg`), and a fullscreen lightbox viewer (`←` `→` `Esc`). Harsh is credited by name with a glowing **`H`** monogram. |
| **Interactive Birthday Cake** | Blow out the flickering candles to trigger smoke wisps, celebratory canvas confetti, and a revealed birthday blessing. |
| **Dual MP3 Vinyl Player** | Docked mini-player with Play/Pause, Next/Previous, Track `1` / `2` switcher, clickable seek bar, mute toggle, animated equalizer bars, and automatic track rotation. |
| **17th Birthday Glowing Rings** | Animated counter-rotating golden orbital rings around **`17 Years`**, glowing **Harsh ↔ Vikash** duo badge with traveling light dot, and global glowing circle-ripple touch animation on every card and tap. |
| **Multiple Creative Cards** | 12 unique bilingual birthday cards across **4 distinct CSS card styles** (VIP Ticket, Foil Plaque, Postage Stamp, Velvet Glass) + **4 luxury themes** (*Champagne Noir*, *Royal Emerald*, *Midnight Rose*, *Burgundy Velvet*). Every visit shows a fresh combination and mood, with one-click **Shuffle Cards** & **Change Theme** controls. |

---

## Project Structure

```text
Birthday-vikash/
├── index.html          # Semantic layout, lock screen, modal, gallery, cake, player, lightbox
├── styles.css          # Warm espresso-obsidian & champagne-gold design system
├── script.js           # Countdown lock, random midnight autoplay, EN/HI i18n, confetti, player
├── images/
│   ├── poster-hero.jpg
│   ├── vikash-full.jpg
│   └── vikash-smile.jpg
└── music/
    ├── song.mp3        # Pujya Rajan Jee special track (~0:59, 2.3 MB)
    ├── Happy Birthday ( Official Video ) Shanky Goswami ｜ Vikram Pannu ｜ New Haryanvi Songs Haryanavi 2023.mp3
    └── README.md
```

---

## Active Soundtrack (`music/`)

Two real 320 kbps stereo MP3 tracks are already included in `music/`:

1. **`music/song.mp3`** — Pujya Rajan Jee special track (~`0:59`, 2.3 MB).
2. **`music/Happy Birthday ( Official Video ) Shanky Goswami ｜ Vikram Pannu ｜ New Haryanvi Songs Haryanavi 2023.mp3`** — *Happy Birthday — Shanky Goswami & Vikram Pannu* (~`3:39`, 8.4 MB).

On unlock (**30 December 2026, 12:00 AM IST**), the player **randomly selects Track 1 or Track 2** and begins playback automatically (or on the first touch, click, or scroll if the browser blocks unmuted autoplay). When one finishes, the other plays next.

> **Tip:** To customize the displayed song titles (English & Hindi), edit `'music.t1.title'` and `'music.t2.title'` inside `script.js`. Never rename binary `.mp3` files using GitHub's web editor—rename locally first, then upload.

---

## Owner Preview (Before 30 December)

Public visitors see the sealed countdown until **30 December 2026 • 12:00 AM IST**.  
To inspect the full birthday experience right now:

- Click **"Owner Preview Passcode"** at the bottom of the lock card and enter **`3012`** (DDMM of 30 December), **or**
- Open the site with `?preview=true`.

To lock out preview access before sharing the final link, set this flag in `script.js`:

```js
enablePreview: false,
```

---

## Customizing Date or Passcode

All key settings live at the top of `script.js` inside `CONFIG`:

```js
const CONFIG = {
  unlockMonth: 12,        // December
  unlockDay: 30,          // 30th
  unlockOffset: '+05:30', // IST
  enablePreview: true,
  previewPasscode: '3012'
};
```

---

## Deploying Live (GitHub Pages)

1. Open repository **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select **`main`** branch and **`/ (root)`** folder, then click **Save**.
4. Share the live link before midnight — it stays locked until **30 December 2026, 12:00 AM IST** and opens automatically with confetti and music.

---

## Quick Hinglish Setup Summary

- `music/song.mp3` aur `Happy Birthday — Shanky Goswami (music/)` mein apne 2 MP3 gaane exact isi naam se daal dena.
- **30 December 2026 raat 12 baje (IST)** site apne aap khulegi aur dono songs mein se koi ek **randomly auto-play** hoga.
- Agar browser sound block kare to screen par golden button dikhega — kahin bhi ek tap karte hi song turant start ho jayega.
- Top-right **`EN | हिंदी`** button se poori site English aur Hindi mein switch hoti hai.
- Preview dekhne ke liye passcode **`3012`** use karo.

---

<div align="center">

*A Birthday Wish from Harsh for Vikash • Stay Happy, Stay Blessed, Keep Shining.*

</div>
