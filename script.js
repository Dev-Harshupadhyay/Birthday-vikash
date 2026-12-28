/* ==========================================================================
   VIKASH BIRTHDAY WEBSITE — LOGIC
   Features:
   - Exact 30 December 12:00 AM IST time-lock + live countdown + auto-unlock
   - Owner preview mode via ?preview=true or passcode "3012"
   - Complete English <-> Hindi instant translation toggle (saved locally)
   - Dual MP3 audio player (music/song.mp3 & Happy Birthday - Shanky Goswami)
   - Fullscreen photo lightbox, 3D poster tilt, interactive birthday cake
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     EASY OWNER CONFIGURATION (Edit these values anytime)
     ------------------------------------------------------------------------ */
  const CONFIG = {
    // Next upcoming 30 December at 12:00:00 AM IST (UTC+05:30).
    // You can also set a fixed ISO string like '2027-10-30T00:00:00+05:30'.
    unlockMonth: 12, // December (1-12)
    unlockDay: 30,   // 30th
    unlockOffset: '+05:30', // IST

    // Set to false before sending if you want zero preview bypass on the page.
    enablePreview: true,
    previewPasscode: '3012', // DDMM (30 Dec)

    // Two MP3 files in the music/ folder (URL-encoded for spaces & Unicode chars on GitHub Pages)
    tracks: [
      {
        src: 'music/song.mp3',
        titleKey: 'music.t1.title'
      },
      {
        src: 'music/' + encodeURIComponent('Happy Birthday ( Official Video ) Shanky Goswami ｜ Vikram Pannu ｜ New Haryanvi Songs Haryanavi 2023.mp3'),
        titleKey: 'music.t2.title'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     BILINGUAL DICTIONARY (English & Hindi)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    en: {
      'page.title': 'Happy Birthday, Vikash — 30 December',
      'brand.name': 'Vikash',
      'brand.date': '30 December',
      'nav.memories': 'Memories',
      'nav.wishes': 'Wishes',
      'nav.cards': 'Cards',
      'deck.eyebrow': 'Fresh Edition Every Visit',
      'deck.title': 'Creative Birthday Cards',
      'deck.subtitle': 'Every time you open or shuffle, a brand-new set of premium CSS cards and wishes from Harsh appears.',
      'deck.themeBtn': 'Change Theme',
      'deck.shuffleBtn': 'Show Different Cards',
      'nav.letter': 'Letter',
      'nav.cake': 'Cake',
      'nav.music': 'Music',

      'lock.eyebrow': 'A Birthday Surprise from Harsh',
      'lock.title': 'Turning 17 — Opening Soon for Vikash',
      'lock.subtitle': 'This private celebration unlocks automatically at midnight on 30 December (12:00 AM IST).',
      'lock.days': 'Days',
      'lock.hours': 'Hours',
      'lock.minutes': 'Minutes',
      'lock.seconds': 'Seconds',
      'lock.target': 'Unlocks on 30 December {year} • 12:00 AM IST',
      'lock.previewTrigger': 'Owner Preview Passcode',

      'modal.eyebrow': 'Owner Access',
      'modal.title': 'Preview Before 30 December',
      'modal.desc': 'Enter the 4-digit passcode to inspect the full birthday experience right now.',
      'modal.unlockBtn': 'Unlock Preview',
      'modal.error': 'Incorrect passcode. Please try again.',
      'modal.hint': 'Tip: Default passcode is the birthday date (DDMM).',

      'preview.banner': 'Preview Mode — Public visitors stay locked until 30 December, 12:00 AM IST.',
      'preview.relock': 'Return to Lock Screen',

      'hero.eyebrow': 'Turning 17 • A Birthday Wish from Harsh • 30 December',
      'milestone.years': 'Years',
      'milestone.eyebrow': 'Chapter 17 • Best Friends Forever',
      'milestone.title': 'Happy 17th Birthday, Vikash',
      'milestone.desc': 'Seventeen looks unforgettable on you, bro. Tap the glowing ring anytime to burst golden confetti — celebrating real friendship between Harsh & Vikash.',
      'milestone.harsh': 'Harsh',
      'milestone.vikash': 'Vikash',
      'milestone.tapHint': 'Tap the glowing 17 ring for a surprise burst',
      'hero.title': 'Happy Birthday, Vikash',
      'hero.lead': 'Life is brighter, louder, and far more unforgettable with a best friend like you. Here is to your dreams, your laughter, and every milestone waiting ahead.',
      'hero.ctaPrimary': 'Explore Memories',
      'hero.ctaSecondary': 'Play Birthday Song',
      'hero.signature': 'Stay Happy • Stay Blessed • Keep Shining',
      'hero.cardTag': 'Special Edition Poster',
      'hero.cardHint': 'Tap photo to view full screen',

      'memories.eyebrow': 'Captured Moments',
      'memories.title': 'Memories Worth Keeping',
      'memories.subtitle': 'Every snapshot carries a story, a laugh, and a moment of brotherhood we will always remember.',
      'memories.poster.title': 'Happy Birthday, Vikash',
      'memories.poster.caption': 'May God fulfill all your dreams and fill your life with endless happiness and success.',
      'memories.m1.tag': 'The Birthday Star',
      'memories.m1.title': 'Effortless Style & Warmth',
      'memories.m1.caption': 'Dressed sharp under golden lights—may your confidence and grace stay just as timeless in every chapter of life.',
      'memories.m2.tag': 'Pure Good Vibes',
      'memories.m2.title': 'A Smile That Lights the Room',
      'memories.m2.caption': 'No matter how crazy the day gets, you always bring calm energy, real smiles, and unforgettable memories.',
      'memories.m3.tag': 'From Harsh • Your Best Friend',
      'memories.m3.title': 'Always Standing By You',
      'memories.m3.caption': 'Built this little corner of the web just to remind you—through every win and every twist, you always have a brother here.',

      'wishes.eyebrow': 'Four Prayers For The Year Ahead',
      'wishes.title': 'Wishes Crafted For You',
      'wishes.w1.title': 'Good Health',
      'wishes.w1.desc': 'May you always be blessed with lasting energy, peace of mind, and the strength to enjoy every single day.',
      'wishes.w2.title': 'Big Success',
      'wishes.w2.desc': 'May every goal you chase turn into proud achievement, opening doors to everything you have ever dreamed of.',
      'wishes.w3.title': 'Endless Happiness',
      'wishes.w3.desc': 'May your mornings feel lighter, your evenings full of laughter, and your heart always surrounded by genuine joy.',
      'wishes.w4.title': 'Always Blessed',
      'wishes.w4.desc': 'May grace guide your choices, kindness surround your path, and good fortune quietly follow wherever you go.',

      'letter.eyebrow': 'A Birthday Wish from Harsh',
      'letter.title': 'Dear Vikash,',
      'letter.p1': 'Happy Birthday, bro. Some people enter your life and quietly make everything better simply by being themselves—you have always been that person for me. Thank you for the honesty, the endless jokes, and the kind of loyalty that never fades when times get tough.',
      'letter.p2': 'On this 30th of December, my wish is simple: never dim your spark. Keep chasing the dreams you talk about late at night, keep smiling the way you do in every photo, and remember that no matter how far life takes us, I am always cheering loudest in your corner.',
      'letter.p3': 'May God fulfill every wish in your heart, protect your peace, and fill this new year with victories worth celebrating together.',
      'letter.signoff': 'With brotherhood & gratitude,',
      'letter.author': 'Harsh — Your Best Friend, Always',

      'cake.eyebrow': 'Make A Wish',
      'cake.title': 'Blow Out The Candles',
      'cake.subtitle': 'Close your eyes, make one heartfelt birthday wish, and tap the button below.',
      'cake.blowBtn': 'Make a Wish & Blow Candles',
      'cake.relightBtn': 'Relight Candles',
      'cake.revealed': 'Wish sent to the universe — Happy Birthday Vikash! Best wishes from Harsh.',

      'music.eyebrow': 'Birthday Soundtrack',
      'music.title': 'Two Songs Dedicated To You',
      'music.subtitle': 'Plays a random track automatically on unlock — tap or scroll anywhere to start.',
      'music.t1.title': 'Birthday Special Track 1',
      'music.t1.desc': 'Pujya Rajan Jee • Special celebration track.',
      'music.t2.title': 'Happy Birthday — Shanky Goswami',
      'music.t2.desc': 'Vikram Pannu • Haryanvi Birthday Special.',
      'music.tapPlay': 'Play',
      'music.playing': 'Playing',
      'music.paused': 'Paused',
      'music.missing': 'Add MP3',
      'music.autoplayHint': 'Tap or scroll anywhere to start the birthday song',

      'footer.text': 'A Birthday Wish from Harsh • For Vikash • 30 December 2026'
    },

    hi: {
      'page.title': 'जन्मदिन मुबारक हो, विकास — 30 दिसंबर',
      'brand.name': 'विकास',
      'brand.date': '30 दिसंबर',
      'nav.memories': 'यादें',
      'nav.wishes': 'दुआएं',
      'nav.cards': 'कार्ड्स',
      'deck.eyebrow': 'हर बार नया अंदाज़',
      'deck.title': 'क्रिएटिव बर्थडे कार्ड्स',
      'deck.subtitle': 'हर बार वेबसाइट खोलने या शफल करने पर हर्ष की तरफ से नए प्रीमियम CSS कार्ड्स और शुभकामनाएं दिखेंगी।',
      'deck.themeBtn': 'थीम बदलें',
      'deck.shuffleBtn': 'नए कार्ड देखें',
      'nav.letter': 'संदेश',
      'nav.cake': 'केक',
      'nav.music': 'संगीत',

      'lock.eyebrow': 'हर्ष की तरफ से खास जन्मदिन सरप्राइज',
      'lock.title': '17वां जन्मदिन — विकास के लिए जल्द खुल रहा है',
      'lock.subtitle': 'यह प्राइवेट बर्थडे वेबसाइट 30 दिसंबर को रात ठीक 12:00 बजे (IST) अपने आप खुल जाएगी।',
      'lock.days': 'दिन',
      'lock.hours': 'घंटे',
      'lock.minutes': 'मिनट',
      'lock.seconds': 'सेकंड',
      'lock.target': 'खुलने का समय: 30 दिसंबर {year} • रात 12:00 बजे IST',
      'lock.previewTrigger': 'ओनर प्रीव्यू पासकोड',

      'modal.eyebrow': 'ओनर एक्सेस',
      'modal.title': '30 दिसंबर से पहले देखें',
      'modal.desc': 'पूरी बर्थडे वेबसाइट अभी देखने के लिए 4 अंकों का पासकोड डालें।',
      'modal.unlockBtn': 'प्रीव्यू खोलें',
      'modal.error': 'पासकोड गलत है। कृपया दोबारा कोशिश करें।',
      'modal.hint': 'संकेत: डिफ़ॉल्ट पासकोड जन्मदिन की तारीख (DDMM) है।',

      'preview.banner': 'प्रीव्यू मोड — बाकी सभी के लिए यह पेज 30 दिसंबर रात 12:00 बजे तक लॉक रहेगा।',
      'preview.relock': 'लॉक स्क्रीन पर वापस जाएं',

      'hero.eyebrow': '17वां जन्मदिन • हर्ष की तरफ से शुभकामना • 30 दिसंबर',
      'milestone.years': 'साल',
      'milestone.eyebrow': 'अध्याय 17 • पक्की दोस्ती हमेशा',
      'milestone.title': '17वां जन्मदिन मुबारक हो, विकास',
      'milestone.desc': '17 साल का यह खास सफर तुम्हारे लिए बेमिसाल हो, भाई। चमकती हुई रिंग पर टच करके सुनहरे कंफ़ेटी का सरप्राइज पाओ — हर्ष और विकास की सच्ची दोस्ती के नाम।',
      'milestone.harsh': 'हर्ष',
      'milestone.vikash': 'विकास',
      'milestone.tapHint': 'सरप्राइज बस्ट के लिए चमकती 17 रिंग पर टैप करें',
      'hero.title': 'जन्मदिन मुबारक हो, विकास',
      'hero.lead': 'तुम्हारे जैसे सच्चे दोस्त के साथ ज़िंदगी और भी खूबसूरत और यादगार बन जाती है। यह दिन तुम्हारे सपनों, हंसी और आने वाली हर बड़ी कामयाबी के नाम है।',
      'hero.ctaPrimary': 'यादें देखें',
      'hero.ctaSecondary': 'बर्थडे गीत चलाएं',
      'hero.signature': 'खुश रहो • आबाद रहो • हमेशा चमकते रहो',
      'hero.cardTag': 'स्पेशल एडिशन पोस्टर',
      'hero.cardHint': 'बड़ा देखने के लिए फ़ोटो पर टैप करें',

      'memories.eyebrow': 'खूबसूरत पल',
      'memories.title': 'दिल के करीब यादें',
      'memories.subtitle': 'हर तस्वीर के पीछे एक कहानी है, एक हंसी है और हमारी दोस्ती का वो पल जो हमेशा साथ रहेगा।',
      'memories.poster.title': 'जन्मदिन मुबारक हो, विकास',
      'memories.poster.caption': 'ईश्वर तुम्हारे हर सपने को पूरा करे और तुम्हारी ज़िंदगी को खुशियों और सफलता से भर दे।',
      'memories.m1.tag': 'आज के सितारे',
      'memories.m1.title': 'सादगी और शानदार अंदाज़',
      'memories.m1.caption': 'सुनहरी रोशनी में तुम्हारा यह अंदाज़ बेमिसाल है—ज़िंदगी के हर सफर में तुम्हारा आत्मविश्वास ऐसे ही बना रहे।',
      'memories.m2.tag': 'खूबसूरत मुस्कान',
      'memories.m2.title': 'मुस्कान जो माहौल सजा दे',
      'memories.m2.caption': 'दिन कितना भी व्यस्त क्यों न हो, तुम्हारी सच्ची मुस्कान और पॉजिटिव एनर्जी हर पल को खास बना देती है।',
      'memories.m3.tag': 'हर्ष की तरफ से • तुम्हारा सबसे अच्छा दोस्त',
      'memories.m3.title': 'हर मोड़ पर तुम्हारा भाई',
      'memories.m3.caption': 'यह छोटा सा तोहफ़ा बस यह याद दिलाने के लिए है—हर जीत और हर मुश्किल में तुम्हारा यह दोस्त हमेशा साथ खड़ा है।',

      'wishes.eyebrow': 'आने वाले साल के लिए चार दुआएं',
      'wishes.title': 'तुम्हारे लिए खास शुभकामनाएं',
      'wishes.w1.title': 'अच्छी सेहत',
      'wishes.w1.desc': 'तुम्हें हमेशा बेहतरीन सेहत, मन की शांति और हर दिन को खुलकर जीने की ताकत मिलती रहे।',
      'wishes.w2.title': 'बड़ी कामयाबी',
      'wishes.w2.desc': 'जिस मंज़िल के लिए तुम मेहनत कर रहे हो, वह तुम्हें जल्द मिले और हर सपना सच हो।',
      'wishes.w3.title': 'बेशुमार खुशियां',
      'wishes.w3.desc': 'तुम्हारी हर सुबह सुकून भरी हो, हर शाम हंसी से गुलज़ार हो और दिल हमेशा खुशियों से भरा रहे।',
      'wishes.w4.title': 'हमेशा आशीर्वाद',
      'wishes.w4.desc': 'ईश्वर की कृपा हमेशा तुम पर बनी रहे, सही राह मिले और हर कदम पर सौभाग्य तुम्हारा साथ दे।',

      'letter.eyebrow': 'हर्ष की तरफ से जन्मदिन संदेश',
      'letter.title': 'प्रिय विकास,',
      'letter.p1': 'जन्मदिन मुबारक हो, भाई। ज़िंदगी में कुछ लोग ऐसे आते हैं जो बस अपने होने से ही सब कुछ बेहतर बना देते हैं—मेरे लिए तुम हमेशा वैसे ही रहे हो। तुम्हारी सच्चाई, बेहिसाब हंसी-मज़ाक और हर मुश्किल वक्त में साथ निभाने वाली दोस्ती के लिए दिल से शुक्रिया।',
      'letter.p2': 'इस 30 दिसंबर को मेरी बस यही दुआ है कि तुम्हारे अंदर की यह चमक कभी कम न हो। जिन सपनों की बात तुम रातों में करते हो, उन सबको हकीकत में बदलो और याद रखो—ज़िंदगी हमें कहीं भी ले जाए, तुम्हारी हर कामयाबी पर सबसे ज़ोर से तालियां मैं ही बजाऊंगा।',
      'letter.p3': 'भगवान तुम्हारे दिल की हर मुराद पूरी करे, तुम्हारे सुकून की रक्षा करे और आने वाले इस नए साल को ऐसी जीतों से भर दे जिनका जश्न हम साथ मिलकर मनाएं।',
      'letter.signoff': 'दोस्ती और भाईचारे के साथ,',
      'letter.author': 'हर्ष — तुम्हारा सबसे अच्छा दोस्त, हमेशा',

      'cake.eyebrow': 'एक विश मांगो',
      'cake.title': 'मोमबत्तियां बुझाओ',
      'cake.subtitle': 'आंखें बंद करो, दिल से एक प्यारी सी विश मांगो और नीचे दिए बटन पर टैप करो।',
      'cake.blowBtn': 'विश मांगें और मोमबत्तियां बुझाएं',
      'cake.relightBtn': 'मोमबत्तियां फिर से जलाएं',
      'cake.revealed': 'तुम्हारी विश ऊपर पहुंच गई — जन्मदिन मुबारक हो विकास! हर्ष की तरफ से ढेर सारी शुभकामनाएं।',

      'music.eyebrow': 'बर्थडे साउंडट्रैक',
      'music.title': 'तुम्हारे लिए दो खास गीत',
      'music.subtitle': 'लॉक खुलते ही दोनों में से एक गीत अपने आप चलेगा — शुरू करने के लिए कहीं भी टच या स्क्रॉल करें।',
      'music.t1.title': 'खास जन्मदिन गीत 1',
      'music.t1.desc': 'पूज्य राजन जी • स्पेशल बर्थडे ऑडियो।',
      'music.t2.title': 'हैप्पी बर्थडे — शैंकी गोस्वामी',
      'music.t2.desc': 'विक्रम पन्नू • हरियाणवी बर्थडे स्पेशल गीत।',
      'music.tapPlay': 'चलाएं',
      'music.playing': 'चल रहा है',
      'music.paused': 'रुका हुआ',
      'music.missing': 'MP3 डालें',
      'music.autoplayHint': 'बर्थडे गीत चलाने के लिए कहीं भी टच या स्क्रॉल करें',

      'footer.text': 'हर्ष की तरफ से जन्मदिन की शुभकामना • विकास के लिए • 30 दिसंबर 2026'
    }
  };

  /* ------------------------------------------------------------------------
     STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  let currentLang = localStorage.getItem('vikash_lang') === 'hi' ? 'hi' : 'en';
  let isUnlocked = false;
  let isPreviewMode = false;
  let countdownTimer = null;
  let currentTrackIndex = 0;
  let currentLightboxIndex = 0;

  const els = {
    body: document.body,
    langToggle: document.getElementById('lang-toggle'),
    btnEn: document.getElementById('btn-lang-en'),
    btnHi: document.getElementById('btn-lang-hi'),

    lockScreen: document.getElementById('lock-screen'),
    cdDays: document.getElementById('cd-days'),
    cdHours: document.getElementById('cd-hours'),
    cdMinutes: document.getElementById('cd-minutes'),
    cdSeconds: document.getElementById('cd-seconds'),
    lockTargetText: document.getElementById('lock-target-text'),

    openPreviewBtn: document.getElementById('open-preview-modal-btn'),
    previewModal: document.getElementById('preview-modal'),
    closePreviewBtn: document.getElementById('close-preview-modal-btn'),
    previewForm: document.getElementById('preview-form'),
    previewInput: document.getElementById('preview-passcode-input'),
    previewError: document.getElementById('preview-error'),

    birthdayContent: document.getElementById('birthday-content'),
    previewBanner: document.getElementById('preview-banner'),
    relockBtn: document.getElementById('relock-btn'),
    posterTiltCard: document.getElementById('poster-tilt-card'),

    cakeStage: document.getElementById('cake-stage'),
    blowBtn: document.getElementById('blow-candles-btn'),
    relightBtn: document.getElementById('relight-candles-btn'),
    wishMsg: document.getElementById('wish-revealed-msg'),

    audio: document.getElementById('audio-player'),
    autoplayHint: document.getElementById('autoplay-hint'),
    heroPlayBtn: document.getElementById('hero-play-btn'),
    miniPlayer: document.getElementById('mini-player'),
    mpPlayBtn: document.getElementById('mp-play-btn'),
    mpPlayIcon: document.getElementById('mp-play-icon'),
    mpPauseIcon: document.getElementById('mp-pause-icon'),
    mpPrevBtn: document.getElementById('mp-prev-btn'),
    mpNextBtn: document.getElementById('mp-next-btn'),
    mpTrackTitle: document.getElementById('mp-track-title'),
    mpTime: document.getElementById('mp-time'),
    mpProgressWrap: document.getElementById('mp-progress-wrap'),
    mpProgressFill: document.getElementById('mp-progress-fill'),
    mpMuteBtn: document.getElementById('mp-mute-btn'),
    mpVolIcon: document.getElementById('mp-vol-icon'),
    mpMutedIcon: document.getElementById('mp-muted-icon'),
    trackCards: Array.from(document.querySelectorAll('.track-card')),
    trackPills: Array.from(document.querySelectorAll('.mp-track-pill')),

    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxDesc: document.getElementById('lightbox-desc'),
    lightboxClose: document.getElementById('lightbox-close'),
    lightboxPrev: document.getElementById('lightbox-prev'),
    lightboxNext: document.getElementById('lightbox-next'),
    lightboxTriggers: Array.from(document.querySelectorAll('.lightbox-trigger')),

    confettiCanvas: document.getElementById('confetti-canvas'),
    creativeGrid: document.getElementById('creative-grid'),
    shuffleCardsBtn: document.getElementById('shuffle-cards-btn'),
    themeCycleBtn: document.getElementById('theme-cycle-btn'),
    themeChip: document.getElementById('theme-chip'),
    heroLead: document.querySelector('.hero-lead'),
    galleryGrid: document.querySelector('.gallery-grid')
  };

  /* ------------------------------------------------------------------------
     TARGET DATE CALCULATION (30 DECEMBER, 12:00 AM IST)
     ------------------------------------------------------------------------ */
  function getNextUnlockDate() {
    const now = new Date();
    const yearNow = now.getUTCFullYear();
    const mm = String(CONFIG.unlockMonth).padStart(2, '0');
    const dd = String(CONFIG.unlockDay).padStart(2, '0');

    // Check if today is currently inside the birthday window (30 Dec IST)
    const thisYearTarget = new Date(`${yearNow}-${mm}-${dd}T00:00:00${CONFIG.unlockOffset}`);
    const endOfBirthday = new Date(thisYearTarget.getTime() + 24 * 60 * 60 * 1000);

    // Keep unlocked for the whole day of 30 December!
    if (now >= thisYearTarget && now < endOfBirthday) {
      return { date: thisYearTarget, year: yearNow, isToday: true };
    }

    if (now < thisYearTarget) {
      return { date: thisYearTarget, year: yearNow, isToday: false };
    }

    // Otherwise lock until next year's 30 December at 12:00 AM IST
    const nextYear = yearNow + 1;
    return {
      date: new Date(`${nextYear}-${mm}-${dd}T00:00:00${CONFIG.unlockOffset}`),
      year: nextYear,
      isToday: false
    };
  }

  const unlockTarget = getNextUnlockDate();

  /* ------------------------------------------------------------------------
     I18N TRANSLATION SYSTEM
     ------------------------------------------------------------------------ */
  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    const raw = dict[key] || TRANSLATIONS.en[key] || key;
    return raw.replace('{year}', unlockTarget.year);
  }

  function applyLanguage(lang, animate = true) {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    localStorage.setItem('vikash_lang', currentLang);

    const runSwap = () => {
      document.documentElement.lang = currentLang;
      document.title = t('page.title');

      els.langToggle.classList.toggle('is-hindi', currentLang === 'hi');
      els.btnEn.classList.toggle('is-active', currentLang === 'en');
      els.btnHi.classList.toggle('is-active', currentLang === 'hi');
      els.btnEn.setAttribute('aria-pressed', String(currentLang === 'en'));
      els.btnHi.setAttribute('aria-pressed', String(currentLang === 'hi'));

      document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        node.textContent = t(key);
      });

      // Keep audio player labels & creative cards synced
      updateTrackUI();
      renderThemeChip();
      renderHeroLead();
      renderCreativeDeck(false);

      // Update open lightbox captions if visible
      if (!els.lightbox.hidden) {
        updateLightboxCaption();
      }
    };

    if (animate) {
      document.body.classList.add('i18n-switching');
      setTimeout(() => {
        runSwap();
        requestAnimationFrame(() => {
          document.body.classList.remove('i18n-switching');
        });
      }, 120);
    } else {
      runSwap();
    }
  }

  els.btnEn.addEventListener('click', () => {
    if (currentLang !== 'en') applyLanguage('en');
  });

  els.btnHi.addEventListener('click', () => {
    if (currentLang !== 'hi') applyLanguage('hi');
  });

  /* ------------------------------------------------------------------------
     LOCK SCREEN & COUNTDOWN
     ------------------------------------------------------------------------ */
  function pad(n, len = 2) {
    return String(Math.max(0, Math.floor(n))).padStart(len, '0');
  }

  function updateCountdown() {
    if (isUnlocked) return;

    const now = new Date();
    const diffMs = unlockTarget.date.getTime() - now.getTime();

    if (diffMs <= 0) {
      unlockWebsite(false, true);
      return;
    }

    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    els.cdDays.textContent = days >= 100 ? String(days) : pad(days, 2);
    els.cdHours.textContent = pad(hours, 2);
    els.cdMinutes.textContent = pad(minutes, 2);
    els.cdSeconds.textContent = pad(seconds, 2);
  }

  function unlockWebsite(preview = false, celebrate = true) {
    isUnlocked = true;
    isPreviewMode = preview;
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }

    els.body.classList.remove('is-locked');
    els.lockScreen.hidden = true;
    els.birthdayContent.hidden = false;
    els.miniPlayer.hidden = false;
    els.previewBanner.hidden = !preview;

    // Trigger reveal observer for sections
    initScrollReveal();

    // Randomly pick between track 0 (song.mp3) and track 1 (Happy Birthday - Shanky Goswami) and auto-play
    userManuallyPaused = false;
    pendingAutoplay = true;
    attachGestureListeners();
    const randomIdx = pickRandomTrackIndex();
    loadTrack(randomIdx, true);

    if (celebrate) {
      setTimeout(() => launchConfetti(140), 220);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function relockWebsite() {
    isUnlocked = false;
    isPreviewMode = false;
    userManuallyPaused = false;
    clearAutoplayFallback();
    els.audio.pause();
    updateTrackUI();

    els.body.classList.add('is-locked');
    els.birthdayContent.hidden = true;
    els.miniPlayer.hidden = true;
    els.previewBanner.hidden = true;
    els.lockScreen.hidden = false;

    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // Preview modal controls
  if (!CONFIG.enablePreview && els.openPreviewBtn) {
    els.openPreviewBtn.hidden = true;
  }

  function openPreviewModal() {
    if (!CONFIG.enablePreview) return;
    els.previewModal.hidden = false;
    els.previewModal.setAttribute('aria-hidden', 'false');
    els.previewError.hidden = true;
    els.previewInput.value = '';
    setTimeout(() => els.previewInput.focus(), 60);
  }

  function closePreviewModal() {
    els.previewModal.hidden = true;
    els.previewModal.setAttribute('aria-hidden', 'true');
  }

  if (els.openPreviewBtn) {
    els.openPreviewBtn.addEventListener('click', openPreviewModal);
  }
  if (els.closePreviewBtn) {
    els.closePreviewBtn.addEventListener('click', closePreviewModal);
  }
  if (els.previewModal) {
    els.previewModal.addEventListener('click', (e) => {
      if (e.target === els.previewModal) closePreviewModal();
    });
  }
  if (els.previewForm) {
    els.previewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (els.previewInput.value.trim() === CONFIG.previewPasscode) {
        closePreviewModal();
        unlockWebsite(true, true);
      } else {
        els.previewError.hidden = false;
        els.previewInput.select();
      }
    });
  }
  if (els.relockBtn) {
    els.relockBtn.addEventListener('click', relockWebsite);
  }

  /* ------------------------------------------------------------------------
     SCROLL REVEAL ANIMATION
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     SUBTLE 3D TILT FOR HERO POSTER CARD
     ------------------------------------------------------------------------ */
  if (els.posterTiltCard && window.matchMedia('(pointer: fine)').matches) {
    els.posterTiltCard.addEventListener('mousemove', (e) => {
      const rect = els.posterTiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      els.posterTiltCard.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });

    els.posterTiltCard.addEventListener('mouseleave', () => {
      els.posterTiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE BIRTHDAY CAKE + CONFETTI BURST
     ------------------------------------------------------------------------ */
  if (els.blowBtn) {
    els.blowBtn.addEventListener('click', () => {
      els.cakeStage.classList.add('is-blown');
      els.blowBtn.hidden = true;
      els.relightBtn.hidden = false;
      els.wishMsg.hidden = false;
      launchConfetti(180);
    });
  }

  if (els.relightBtn) {
    els.relightBtn.addEventListener('click', () => {
      els.cakeStage.classList.remove('is-blown');
      els.relightBtn.hidden = true;
      els.blowBtn.hidden = false;
      els.wishMsg.hidden = true;
    });
  }

  // Lightweight canvas confetti engine (Gold, Champagne, Crimson, Warm Ivory)
  const confettiColors = ['#d4af6a', '#ebd4a6', '#a83a40', '#f6efe6', '#c88d55'];
  let confettiParticles = [];
  let confettiRaf = null;

  function resizeConfettiCanvas() {
    if (!els.confettiCanvas) return;
    els.confettiCanvas.width = window.innerWidth;
    els.confettiCanvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resizeConfettiCanvas);
  resizeConfettiCanvas();

  function launchConfetti(count = 120) {
    if (!els.confettiCanvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const w = els.confettiCanvas.width;
    const h = els.confettiCanvas.height;

    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.25,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 8,
        color: confettiColors[i % confettiColors.length],
        vx: (Math.random() - 0.5) * 3.8,
        vy: 2.5 + Math.random() * 3.8,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10,
        opacity: 1
      });
    }

    if (!confettiRaf) {
      renderConfetti();
    }
  }

  function renderConfetti() {
    const ctx = els.confettiCanvas.getContext('2d');
    const w = els.confettiCanvas.width;
    const h = els.confettiCanvas.height;
    ctx.clearRect(0, 0, w, h);

    confettiParticles = confettiParticles.filter((p) => p.y < h + 30 && p.opacity > 0.04);

    confettiParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.vy += 0.04;
      if (p.y > h * 0.72) p.opacity -= 0.018;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (confettiParticles.length > 0) {
      confettiRaf = requestAnimationFrame(renderConfetti);
    } else {
      ctx.clearRect(0, 0, w, h);
      confettiRaf = null;
    }
  }

  /* ------------------------------------------------------------------------
     DUAL MP3 AUDIO PLAYER (music/song.mp3 & Happy Birthday - Shanky Goswami)
     ------------------------------------------------------------------------ */
  let audioHasError = false;
  let pendingAutoplay = false;
  let userManuallyPaused = false;
  let gestureListenersAttached = false;

  const AUTOPLAY_EVENTS = ['pointerdown', 'click', 'touchstart', 'touchend', 'touchmove', 'scroll', 'wheel', 'keydown'];

  function pickRandomTrackIndex() {
    if (CONFIG.tracks.length <= 1) return 0;
    return Math.floor(Math.random() * CONFIG.tracks.length);
  }

  function attachGestureListeners() {
    if (gestureListenersAttached) return;
    gestureListenersAttached = true;
    AUTOPLAY_EVENTS.forEach((evt) => {
      window.addEventListener(evt, retryAutoplayOnGesture, { passive: true, capture: true });
    });
  }

  function detachGestureListeners() {
    if (!gestureListenersAttached) return;
    gestureListenersAttached = false;
    AUTOPLAY_EVENTS.forEach((evt) => {
      window.removeEventListener(evt, retryAutoplayOnGesture, { capture: true });
    });
  }

  function showAutoplayHint() {
    if (userManuallyPaused || audioHasError || !isUnlocked) return;
    pendingAutoplay = true;
    attachGestureListeners();
    if (els.autoplayHint) {
      els.autoplayHint.hidden = false;
    }
  }

  function clearAutoplayFallback() {
    pendingAutoplay = false;
    detachGestureListeners();
    if (els.autoplayHint) {
      els.autoplayHint.hidden = true;
    }
  }

  function retryAutoplayOnGesture(e) {
    if (!isUnlocked || userManuallyPaused || audioHasError) return;
    // Ignore clicks on explicit pause/mute controls so they behave normally
    if (e && e.target && e.target.closest && e.target.closest('#mp-play-btn, #mp-mute-btn, .track-card')) {
      return;
    }
    if (!els.audio.paused) {
      clearAutoplayFallback();
      return;
    }
    if (!els.audio.getAttribute('src')) {
      loadTrack(currentTrackIndex, true);
      return;
    }
    const p = els.audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        clearAutoplayFallback();
        updateTrackUI();
      }).catch(() => {
        // Browser may reject scroll/touchmove; keep listeners armed for next tap/touchend/click
        if (audioHasError) clearAutoplayFallback();
      });
    }
  }

  if (els.autoplayHint) {
    els.autoplayHint.addEventListener('click', (e) => {
      e.stopPropagation();
      userManuallyPaused = false;
      retryAutoplayOnGesture();
    });
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function loadTrack(index, autoplay = false) {
    currentTrackIndex = (index + CONFIG.tracks.length) % CONFIG.tracks.length;
    const track = CONFIG.tracks[currentTrackIndex];
    const currentSrcAttr = els.audio.getAttribute('src');

    if (currentSrcAttr !== track.src) {
      audioHasError = false;
      els.audio.src = track.src;
      els.audio.load();
    }

    updateTrackUI();

    if (autoplay) {
      const playPromise = els.audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          clearAutoplayFallback();
          updateTrackUI();
        }).catch(() => {
          // Only show tap-to-play hint if the file isn't broken/empty
          if (!audioHasError) {
            showAutoplayHint();
          }
          updateTrackUI();
        });
      }
    }
  }

  function togglePlayPause() {
    if (!els.audio.getAttribute('src')) {
      loadTrack(currentTrackIndex, true);
      return;
    }

    if (els.audio.paused) {
      userManuallyPaused = false;
      els.audio.play().catch(() => {
        if (audioHasError) {
          updateTrackUI();
        } else {
          showAutoplayHint();
        }
      });
    } else {
      userManuallyPaused = true;
      clearAutoplayFallback();
      els.audio.pause();
    }
  }

  function updateTrackUI() {
    const isPlaying = !els.audio.paused && Boolean(els.audio.getAttribute('src'));
    const track = CONFIG.tracks[currentTrackIndex];

    els.mpTrackTitle.textContent = t(track.titleKey);
    els.mpPlayIcon.hidden = isPlaying;
    els.mpPauseIcon.hidden = !isPlaying;
    els.miniPlayer.classList.toggle('is-playing', isPlaying);

    els.trackCards.forEach((card, idx) => {
      const selected = idx === currentTrackIndex;
      const cardPlaying = selected && isPlaying;
      card.classList.toggle('is-selected', selected);
      card.classList.toggle('is-playing', cardPlaying);

      const status = card.querySelector('[data-track-status]');
      if (status) {
        if (cardPlaying) status.textContent = t('music.playing');
        else if (selected && audioHasError) status.textContent = t('music.missing');
        else if (selected && els.audio.currentTime > 0) status.textContent = t('music.paused');
        else status.textContent = t('music.tapPlay');
      }
    });

    els.trackPills.forEach((pill, idx) => {
      pill.classList.toggle('is-active', idx === currentTrackIndex);
    });
  }

  els.mpPlayBtn.addEventListener('click', togglePlayPause);
  els.heroPlayBtn.addEventListener('click', () => {
    userManuallyPaused = false;
    loadTrack(pickRandomTrackIndex(), true);
    document.getElementById('soundtrack').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  els.mpPrevBtn.addEventListener('click', () => { userManuallyPaused = false; loadTrack(currentTrackIndex - 1, true); });
  els.mpNextBtn.addEventListener('click', () => { userManuallyPaused = false; loadTrack(currentTrackIndex + 1, true); });

  els.trackCards.forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.trackIndex);
      if (idx === currentTrackIndex && !els.audio.paused) {
        userManuallyPaused = true;
        clearAutoplayFallback();
        els.audio.pause();
      } else {
        userManuallyPaused = false;
        loadTrack(idx, true);
      }
    });
  });

  els.trackPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.dataset.pillIndex);
      userManuallyPaused = false;
      loadTrack(idx, true);
    });
  });

  els.mpMuteBtn.addEventListener('click', () => {
    els.audio.muted = !els.audio.muted;
    els.mpVolIcon.hidden = els.audio.muted;
    els.mpMutedIcon.hidden = !els.audio.muted;
  });

  els.mpProgressWrap.addEventListener('click', (e) => {
    const dur = els.audio.duration;
    if (!Number.isFinite(dur) || dur <= 0) return;
    const rect = els.mpProgressWrap.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    els.audio.currentTime = ratio * dur;
  });

  els.audio.addEventListener('play', () => {
    audioHasError = false;
    clearAutoplayFallback();
    updateTrackUI();
  });
  els.audio.addEventListener('pause', updateTrackUI);
  els.audio.addEventListener('error', () => {
    audioHasError = true;
    clearAutoplayFallback();
    els.mpTime.textContent = t('music.missing');
    updateTrackUI();
  });
  els.audio.addEventListener('loadedmetadata', () => {
    audioHasError = false;
    els.mpTime.textContent = `0:00 / ${formatTime(els.audio.duration)}`;
  });
  els.audio.addEventListener('timeupdate', () => {
    const cur = els.audio.currentTime;
    const dur = els.audio.duration;
    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    els.mpProgressFill.style.width = `${pct}%`;
    els.mpProgressWrap.setAttribute('aria-valuenow', String(Math.round(pct)));
    els.mpTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  });
  els.audio.addEventListener('ended', () => {
    // Smoothly auto-play the next MP3 song
    loadTrack(currentTrackIndex + 1, true);
  });

  /* ------------------------------------------------------------------------
     FULLSCREEN PHOTO LIGHTBOX
     ------------------------------------------------------------------------ */
  function updateLightboxCaption() {
    const imgEl = els.lightboxTriggers[currentLightboxIndex];
    if (!imgEl) return;
    els.lightboxImg.src = imgEl.getAttribute('src');
    els.lightboxImg.alt = imgEl.getAttribute('alt') || '';
    els.lightboxTitle.textContent = t(imgEl.dataset.titleKey || 'hero.title');
    els.lightboxDesc.textContent = t(imgEl.dataset.captionKey || 'memories.poster.caption');
  }

  function openLightbox(index) {
    currentLightboxIndex = (index + els.lightboxTriggers.length) % els.lightboxTriggers.length;
    updateLightboxCaption();
    els.lightbox.hidden = false;
    els.lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    els.lightbox.setAttribute('aria-hidden', 'true');
  }

  els.lightboxTriggers.forEach((img, idx) => {
    img.onclick = () => openLightbox(idx);
  });

  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightboxPrev.addEventListener('click', () => openLightbox(currentLightboxIndex - 1));
  els.lightboxNext.addEventListener('click', () => openLightbox(currentLightboxIndex + 1));
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.lightbox.hidden) closeLightbox();
      if (!els.previewModal.hidden) closePreviewModal();
    } else if (!els.lightbox.hidden && e.key === 'ArrowRight') {
      openLightbox(currentLightboxIndex + 1);
    } else if (!els.lightbox.hidden && e.key === 'ArrowLeft') {
      openLightbox(currentLightboxIndex - 1);
    }
  });

  /* ------------------------------------------------------------------------
     ROTATING THEMES & 12 CREATIVE PREMIUM CSS CARDS (Different Every Visit!)
     ------------------------------------------------------------------------ */
  const THEMES = [
    { id: 'champagne', en: 'Champagne Noir', hi: 'शैंपेन नोयर' },
    { id: 'emerald',   en: 'Royal Emerald',  hi: 'रॉयल एमरल्ड' },
    { id: 'sapphire',  en: 'Midnight Rose',  hi: 'मिडनाइट रोज़' },
    { id: 'burgundy',  en: 'Burgundy Velvet', hi: 'बरगंडी वेलवेट' }
  ];

  const HERO_LEADS = [
    {
      en: 'Life is brighter, louder, and far more unforgettable with a best friend like you. Here is to your dreams, your laughter, and every milestone waiting ahead.',
      hi: 'तुम्हारे जैसे सच्चे दोस्त के साथ ज़िंदगी और भी खूबसूरत और यादगार बन जाती है। यह दिन तुम्हारे सपनों, हंसी और आने वाली हर बड़ी कामयाबी के नाम है।'
    },
    {
      en: 'Another year stronger, wiser, and bolder. From late-night talks to big celebrations, thank you for being a true brother in every season.',
      hi: 'एक और साल और ज़्यादा दमदार, समझदार और शानदार। देर रात की बातों से बड़े जश्न तक, हर मौसम में सच्चा भाई बने रहने के लिए शुक्रिया।'
    },
    {
      en: 'May 30 December 2026 mark the start of your finest chapter yet—packed with calm peace, fearless ambition, and victories we celebrate side by side.',
      hi: '30 दिसंबर 2026 तुम्हारे जीवन के सबसे बेहतरीन अध्याय की शुरुआत बने—सुकून, बड़े हौसले और उन जीतों के साथ जिनका जश्न हम साथ मनाएं।'
    },
    {
      en: 'Some friendships need no introduction—just real loyalty and timeless smiles. Wishing you endless blessings and unstoppable growth, Vikash.',
      hi: 'कुछ दोस्ती को किसी परिचय की ज़रूरत नहीं होती—बस सच्चा साथ और प्यारी मुस्कान। तुम्हें ढेरों दुआएं और बेहिसाब तरक्की मिले, विकास।'
    }
  ];

  const CREATIVE_CARDS_POOL = [
    {
      id: 'vip-pass', style: 'cc--ticket', num: '01',
      badgeEn: 'VIP Midnight Pass', badgeHi: 'वीआईपी मिडनाइट पास',
      titleEn: 'Admit One: Birthday Legend', titleHi: 'खास एंट्री: बर्थडे लेजेंड',
      quoteEn: 'Front-row access to non-stop laughter, big victories, and unforgettable memories all through 2027.',
      quoteHi: 'पूरे 2027 में हंसी, बड़ी जीतों और न भुलाने वाली यादों का स्पेशल वीआईपी पास।',
      fromEn: 'Issued by Harsh', fromHi: 'हर्ष की तरफ से'
    },
    {
      id: 'foil-toast', style: 'cc--foil', num: '02',
      badgeEn: 'Golden Plaque', badgeHi: 'गोल्डन सम्मान',
      titleEn: 'Brotherhood Award', titleHi: 'सच्ची दोस्ती सम्मान',
      quoteEn: 'Presented to Vikash for always showing up with honesty, good energy, and zero drama.',
      quoteHi: 'हमेशा सच्चाई, अच्छी एनर्जी और पक्की यारी निभाने के लिए विकास को दिल से सम्मान।',
      fromEn: 'With respect, Harsh', fromHi: 'दिल से, हर्ष'
    },
    {
      id: 'stamp-letter', style: 'cc--stamp', num: '03',
      badgeEn: 'Midnight Postcard', badgeHi: 'मिडनाइट पोस्टकार्ड',
      titleEn: 'Keep That Smile Loud', titleHi: 'यह मुस्कान हमेशा रहे',
      quoteEn: 'No stress, no doubt—whatever waits next year, you have the heart to handle it and win.',
      quoteHi: 'न कोई चिंता न कोई डर—आने वाले साल की हर चुनौती जीतने का दम तुम्हारे अंदर है।',
      fromEn: 'Sent by Harsh', fromHi: 'हर्ष द्वारा'
    },
    {
      id: 'glass-promise', style: 'cc--glass', num: '04',
      badgeEn: 'Best Friend Promise', badgeHi: 'पक्के दोस्त का वादा',
      titleEn: 'Always In Your Corner', titleHi: 'हर मोड़ पर तुम्हारे साथ',
      quoteEn: 'Whether we talk daily or get busy chasing goals, one call away is a promise that never expires.',
      quoteHi: 'चाहे रोज़ बात हो या काम में व्यस्त हों, एक कॉल पर हाज़िर रहने का वादा हमेशा पक्का रहेगा।',
      fromEn: 'Promise from Harsh', fromHi: 'हर्ष का वादा'
    },
    {
      id: 'ticket-chapter', style: 'cc--ticket', num: '05',
      badgeEn: 'Boarding Pass 2027', badgeHi: 'बोर्डिंग पास 2027',
      titleEn: 'Destination: Big Dreams', titleHi: 'मंज़िल: बड़े सपने',
      quoteEn: 'Flight 30-12 departs at midnight. Pack confidence, gratitude, and room for huge blessings.',
      quoteHi: 'फ्लाइट 30-12 रात 12 बजे रवाना। आत्मविश्वास और बड़ी खुशियों के लिए तैयार हो जाओ।',
      fromEn: 'Captain Harsh', fromHi: 'दोस्त हर्ष'
    },
    {
      id: 'foil-blessings', style: 'cc--foil', num: '06',
      badgeEn: 'Special Blessing', badgeHi: 'खास आशीर्वाद',
      titleEn: 'Peace Over Pressure', titleHi: 'सुकून और संतुलन',
      quoteEn: 'May your hard work bring calm mornings, proud parents, and success that feels deeply fulfilling.',
      quoteHi: 'तुम्हारी मेहनत से सुबहें सुकून भरी हों, परिवार गर्व करे और सच्ची कामयाबी मिले।',
      fromEn: 'Prayer by Harsh', fromHi: 'हर्ष की दुआ'
    },
    {
      id: 'stamp-vibes', style: 'cc--stamp', num: '07',
      badgeEn: 'Vibe Edition', badgeHi: 'स्पेशल वाइब',
      titleEn: 'Zero Fake Energy', titleHi: 'सबसे असली यारी',
      quoteEn: 'Real friends are rare in a noisy world—glad I found one who stays genuine every single time.',
      quoteHi: 'शोर भरी दुनिया में सच्चे दोस्त कम मिलते हैं—खुशी है कि तुम जैसा असली भाई साथ है।',
      fromEn: 'Always, Harsh', fromHi: 'हमेशा, हर्ष'
    },
    {
      id: 'glass-growth', style: 'cc--glass', num: '08',
      badgeEn: 'Power Note', badgeHi: 'जोश भरा संदेश',
      titleEn: 'Level Up Fearlessly', titleHi: 'बिना डरे आगे बढ़ो',
      quoteEn: 'Bet on yourself this year. Learn fast, stay humble, and let your progress speak louder than words.',
      quoteHi: 'इस साल खुद पर भरोसा रखो। तेज़ सीखो, विनम्र रहो और अपनी कामयाबी से जवाब दो।',
      fromEn: 'Cheers, Harsh', fromHi: 'तुम्हारा हर्ष'
    },
    {
      id: 'ticket-laugh', style: 'cc--ticket', num: '09',
      badgeEn: 'Fun Voucher', badgeHi: 'मस्ती वाउचर',
      titleEn: 'Unlimited Inside Jokes', titleHi: 'बेशुमार हंसी-मज़ाक',
      quoteEn: 'Good for endless tea breaks, random photo shoots, and laughing till our stomachs hurt.',
      quoteHi: 'चाय की बैठकों, अचानक क्लिक फ़ोटो और पेट दर्द होने तक हंसने का अनलिमिटेड पास।',
      fromEn: 'Redeem with Harsh', fromHi: 'हर्ष के साथ'
    },
    {
      id: 'foil-shine', style: 'cc--foil', num: '10',
      badgeEn: 'Gold Edition', badgeHi: 'गोल्ड एडिशन',
      titleEn: 'Stay Golden, Vikash', titleHi: 'ऐसे ही चमकते रहो',
      quoteEn: 'Never shrink your personality to fit small rooms. You were meant to shine brightly and kindly.',
      quoteHi: 'अपनी चमक कभी कम मत होने देना। तुम बड़ी राहों और अच्छी रोशनी के लिए बने हो।',
      fromEn: 'Warmly, Harsh', fromHi: 'प्यार से, हर्ष'
    },
    {
      id: 'stamp-health', style: 'cc--stamp', num: '11',
      badgeEn: 'Year-Round Wish', badgeHi: 'पूरे साल की दुआ',
      titleEn: 'Strong Mind & Body', titleHi: 'मज़बूत मन और सेहत',
      quoteEn: 'Before money, fame, or trophies—may you always wake up healthy, rested, and genuinely happy.',
      quoteHi: 'दौलत और शोहरत से पहले—तुम हर सुबह सेहतमंद, तरोताज़ा और दिल से खुश उठो।',
      fromEn: 'Wish from Harsh', fromHi: 'हर्ष की शुभकामना'
    },
    {
      id: 'glass-stars', style: 'cc--glass', num: '12',
      badgeEn: 'Collector Card', badgeHi: 'कलेक्टर कार्ड',
      titleEn: 'Stories Yet To Happen', titleHi: 'आने वाले सुनहरे पल',
      quoteEn: 'Our best photos, biggest wins, and loudest celebrations are still waiting ahead of us.',
      quoteHi: 'हमारी सबसे अच्छी तस्वीरें, सबसे बड़ी जीतें और सबसे बड़ा जश्न अभी आना बाकी है।',
      fromEn: 'With love, Harsh', fromHi: 'दिल से, हर्ष'
    }
  ];

  let currentThemeIndex = 0;
  let currentHeroLeadIndex = 0;
  let activeCreativeCards = [];

  function applyTheme(index, save = true) {
    currentThemeIndex = (index + THEMES.length) % THEMES.length;
    const theme = THEMES[currentThemeIndex];
    if (theme.id === 'champagne') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme.id);
    }
    if (save) {
      localStorage.setItem('vikash_last_theme', theme.id);
    }
    renderThemeChip();
  }

  function renderThemeChip() {
    if (!els.themeChip) return;
    const theme = THEMES[currentThemeIndex];
    els.themeChip.textContent = currentLang === 'hi' ? theme.hi : theme.en;
  }

  function pickInitialTheme() {
    const lastTheme = localStorage.getItem('vikash_last_theme');
    const candidates = THEMES
      .map((t, i) => ({ id: t.id, i }))
      .filter((x) => x.id !== lastTheme);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || { i: 0 };
    applyTheme(chosen.i, true);
  }

  function pickInitialHeroLead() {
    const lastIdx = Number(localStorage.getItem('vikash_last_lead'));
    let idx = Math.floor(Math.random() * HERO_LEADS.length);
    if (HERO_LEADS.length > 1 && idx === lastIdx) {
      idx = (idx + 1) % HERO_LEADS.length;
    }
    currentHeroLeadIndex = idx;
    localStorage.setItem('vikash_last_lead', String(idx));
    renderHeroLead();
  }

  function renderHeroLead() {
    if (!els.heroLead) return;
    const lead = HERO_LEADS[currentHeroLeadIndex];
    els.heroLead.textContent = currentLang === 'hi' ? lead.hi : lead.en;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function selectFreshCreativeCards() {
    const lastKey = localStorage.getItem('vikash_last_deck') || '';
    const lastIds = new Set(lastKey.split(',').filter(Boolean));
    // Prefer cards not seen on the immediate previous visit
    const unseen = shuffleArray(CREATIVE_CARDS_POOL.filter((c) => !lastIds.has(c.id)));
    const seen = shuffleArray(CREATIVE_CARDS_POOL.filter((c) => lastIds.has(c.id)));
    const combined = unseen.concat(seen);

    // Try to include all 4 distinct card CSS archetypes in every 4-card deal!
    const stylesOrder = ['cc--ticket', 'cc--foil', 'cc--stamp', 'cc--glass'];
    const picked = [];
    stylesOrder.forEach((st) => {
      const match = combined.find((c) => c.style === st && !picked.includes(c));
      if (match) picked.push(match);
    });
    for (const c of combined) {
      if (picked.length >= 4) break;
      if (!picked.includes(c)) picked.push(c);
    }

    activeCreativeCards = shuffleArray(picked);
    localStorage.setItem('vikash_last_deck', activeCreativeCards.map((c) => c.id).join(','));
    renderCreativeDeck(true);
  }

  function renderCreativeDeck(animate = true) {
    if (!els.creativeGrid || !activeCreativeCards.length) return;
    els.creativeGrid.innerHTML = '';

    activeCreativeCards.forEach((card, idx) => {
      const article = document.createElement('article');
      article.className = `creative-card ${card.style}`;
      article.setAttribute('data-num', card.num);
      if (!animate) {
        article.style.animation = 'none';
      }

      const isHi = currentLang === 'hi';
      article.innerHTML = `
        <div class="cc-top">
          <span class="cc-badge">${isHi ? card.badgeHi : card.badgeEn}</span>
          <span class="cc-edition">#${card.num}</span>
        </div>
        <div>
          <h3 class="cc-title">${isHi ? card.titleHi : card.titleEn}</h3>
          <p class="cc-quote">${isHi ? card.quoteHi : card.quoteEn}</p>
        </div>
        <div class="cc-footer">
          <span class="cc-from">${isHi ? card.fromHi : card.fromEn}</span>
          <span class="cc-date">30·12·2026</span>
        </div>
      `;
      els.creativeGrid.appendChild(article);
    });
  }

  function shuffleMemoryCards() {
    if (!els.galleryGrid) return;
    const cards = Array.from(els.galleryGrid.querySelectorAll('.memory-card'));
    if (cards.length < 2) return;
    const shuffled = shuffleArray(cards);
    shuffled.forEach((card, idx) => {
      els.galleryGrid.appendChild(card);
      const badge = card.querySelector('.memory-index');
      if (badge) badge.textContent = String(idx + 1).padStart(2, '0');
    });
    // Keep lightbox arrow order aligned with displayed card order
    els.lightboxTriggers = Array.from(document.querySelectorAll('.lightbox-trigger'));
    els.lightboxTriggers.forEach((img, idx) => {
      img.onclick = () => openLightbox(idx);
    });
  }

  if (els.shuffleCardsBtn) {
    els.shuffleCardsBtn.addEventListener('click', () => {
      selectFreshCreativeCards();
    });
  }

  if (els.themeCycleBtn) {
    els.themeCycleBtn.addEventListener('click', () => {
      applyTheme(currentThemeIndex + 1, true);
    });
  }

  pickInitialTheme();
  pickInitialHeroLead();
  shuffleMemoryCards();
  selectFreshCreativeCards();

  /* ------------------------------------------------------------------------
     17TH BIRTHDAY GLOWING RING BURST & GLOBAL TOUCH RIPPLE ANIMATIONS
     ------------------------------------------------------------------------ */
  const orbit17Btn = document.getElementById('orbit-17-btn');
  if (orbit17Btn) {
    orbit17Btn.addEventListener('click', () => {
      orbit17Btn.classList.remove('is-bursting');
      // Force reflow so rapid taps replay fast spin burst
      void orbit17Btn.offsetWidth;
      orbit17Btn.classList.add('is-bursting');
      launchConfetti(110);
      setTimeout(() => orbit17Btn.classList.remove('is-bursting'), 1500);
    });
  }

  function spawnTouchRings(x, y) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;

    const inner = document.createElement('span');
    inner.className = 'touch-ring';
    inner.style.left = `${x}px`;
    inner.style.top = `${y}px`;
    document.body.appendChild(inner);

    const outer = document.createElement('span');
    outer.className = 'touch-ring touch-ring--outer';
    outer.style.left = `${x}px`;
    outer.style.top = `${y}px`;
    document.body.appendChild(outer);

    setTimeout(() => {
      inner.remove();
      outer.remove();
    }, 860);
  }

  // Trigger glowing circular ring ripple + soft card glow flash on ANY touch/click
  document.addEventListener('pointerdown', (e) => {
    spawnTouchRings(e.clientX, e.clientY);

    const card = e.target && e.target.closest
      ? e.target.closest('.memory-card, .wish-card, .creative-card, .letter-card, .cake-card, .track-card, .poster-card, .milestone-card')
      : null;

    if (card) {
      card.classList.add('is-touched');
      setTimeout(() => card.classList.remove('is-touched'), 280);
    }
  }, { passive: true });

  /* ------------------------------------------------------------------------
     INITIALIZE APP
     ------------------------------------------------------------------------ */
  applyLanguage(currentLang, false);

  const params = new URLSearchParams(window.location.search);
  const wantPreview = CONFIG.enablePreview && params.get('preview') === 'true';

  if (unlockTarget.isToday) {
    unlockWebsite(false, true);
  } else if (wantPreview) {
    unlockWebsite(true, false);
  } else {
    els.body.classList.add('is-locked');
    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);
  }
})();
