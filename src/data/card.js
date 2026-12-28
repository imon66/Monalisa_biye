/*
 * All the words, dates, photos and links on the card live here.
 * Edit this file to change the content; the components only read from it.
 *
 * Rows with an empty value ('') are hidden automatically, so you can fill
 * them in later without touching any other file.
 */
import groomSuit from '../assets/photos/groom-suit.jpg';
import groomSuitSm from '../assets/photos/groom-suit-720.jpg';
import brideGopal from '../assets/photos/bride-gopal.jpg';
import brideGopalSm from '../assets/photos/bride-gopal-720.jpg';
import brideGreen from '../assets/photos/bride-green.jpg';
import brideGreenSm from '../assets/photos/bride-green-720.jpg';
import coupleBouquet from '../assets/photos/couple-bouquet.jpg';
import coupleBouquetSm from '../assets/photos/couple-bouquet-720.jpg';
import coupleFrame from '../assets/photos/couple-frame.jpg';
import coupleFrameSm from '../assets/photos/couple-frame-720.jpg';
import brideMehendi from '../assets/photos/bride-mehendi.jpg';
import brideMehendiSm from '../assets/photos/bride-mehendi-720.jpg';
import brideParents from '../assets/photos/bride-parents.jpg';
import brideParentsSm from '../assets/photos/bride-parents-720.jpg';

// `small` is a 720px-wide copy for small tiles on phones; the full photo opens in the viewer
const photos = {
  groomSuit: { src: groomSuit, small: groomSuitSm, w: 1086, h: 1448, alt: 'স্যুট পরে পাত্র সুমন' },
  brideGopal: { src: brideGopal, small: brideGopalSm, w: 1166, h: 1349, alt: 'হাতে গোপাল নিয়ে বেগুনি শাড়িতে পাত্রী মোনালিসা' },
  brideGreen: { src: brideGreen, small: brideGreenSm, w: 1165, h: 1350, alt: 'সবুজ শাড়িতে হাসিমুখে মোনালিসা' },
  coupleBouquet: { src: coupleBouquet, small: coupleBouquetSm, w: 1202, h: 832, alt: 'ফুলের তোড়া হাতে সুমন ও মোনালিসা' },
  coupleFrame: { src: coupleFrame, small: coupleFrameSm, w: 1000, h: 1500, alt: 'ছবির ফ্রেম হাতে সুমন ও মোনালিসা' },
  brideParents: { src: brideParents, small: brideParentsSm, w: 1200, h: 800, alt: 'বাবা ও মায়ের সঙ্গে মোনালিসা' },
  brideMehendi: { src: brideMehendi, small: brideMehendiSm, w: 1000, h: 1500, alt: 'মেহেন্দি রাঙা হাতে মোনালিসা' },
};

export const card = {
  pageTitle: 'সুমন ও মোনালিসার শুভ বিবাহ',
  mantra: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',

  couple: {
    groom: 'সুমন',
    bride: 'মোনালিসা',
    groomInitial: 'সু',
    brideInitial: 'মো',
  },

  hero: {
    title: 'শুভ বিবাহ', // small label on the envelope letter
    // the big hand-lettered heading: small red line, large red word, gold word
    lettering: ['আমাদের একমাত্র', 'মেয়ের', 'বিয়ে'],
    sub: 'সপরিবারে সাদর আমন্ত্রণ',
  },

  families: {
    eyebrow: 'পাত্র ও পাত্রী পরিচিতি',
    title: 'দুটি হৃদয়, এক বন্ধন',
    knot: 'গাঁটছড়া',
    groom: {
      label: 'পাত্র',
      name: 'সুমন',
      photo: photos.groomSuit,
      // Fill these in when you have them. Empty rows are not shown.
      details: [
        { k: 'পিতা', v: '' },
        { k: 'মাতা', v: '' },
        { k: 'নিবাস', v: '' },
      ],
    },
    bride: {
      label: 'পাত্রী',
      name: 'মোনালিসা মাল',
      photo: photos.brideGopal,
      details: [
        { k: 'পিতা', v: 'শ্রীযুক্ত প্রতাপ মাল' },
        { k: 'মাতা', v: 'শ্রীমতী সীমা মাল' },
        { k: 'ঠাকুরদা', v: 'স্বর্গীয় কার্তিক চন্দ্র মাল' },
        { k: 'ঠাকুরমা', v: 'শ্রীমত্যা কল্পনা মাল' },
        { k: 'নিবাস', v: 'উনসানী গোয়ালবাটী, পো: উনসানী, থানা: সাঁতরাগাছি, জেলা: হাওড়া – ৭১১৩০২' },
      ],
    },
    // photo of the bride with her parents, shown under the two cards
    blessing: {
      photo: photos.brideParents,
      title: 'মা-বাবার সঙ্গে',
      line: 'বাবা-মায়ের আশীর্বাদ মাথায় নিয়ে নতুন জীবনের পথে।',
    },
  },

  date: {
    eyebrow: 'বিবাহের তারিখ',
    title: 'শুভ দিনক্ষণ',
    hint: 'পান পাতাটি আলতো করে ঘষে দেখুন',
    skip: 'ঘষতে না চাইলে এখানে ছুঁয়ে দিন',
    day: '৯ই',
    month: 'ফাল্গুন ১৪৩৩',
    weekday: 'সোমবার',
    english: 'ইং ২২ ফেব্রুয়ারি ২০২৭',
    lagna: '', // e.g. 'শুভ লগ্ন · রাত ৮টা ১৫ মিনিট' — leave empty to hide
    // The countdown runs to the start of the wedding day (India time).
    // If you get the lagna time, put it here too, e.g. '2027-02-22T20:15:00+05:30'.
    countdownTo: '2027-02-22T00:00:00+05:30',
    countdownLabel: 'শুভ দিনের আর বাকি',
    countdownDone: 'শুভ দিন এসে গেছে!',
  },

  letter: {
    eyebrow: 'সবিনয় নিবেদন',
    title: 'মনের কথা',
    paragraphs: [
      'প্রজাপতির নির্বন্ধে আগামী ৯ই ফাল্গুন ১৪৩৩, সোমবার, সুমন ও মোনালিসা চিরজীবনের বন্ধনে আবদ্ধ হতে চলেছে।',
      'এই শুভক্ষণে আপনার সপরিবারে উপস্থিতি আর আন্তরিক আশীর্বাদ নবদম্পতির নতুন জীবনের পথচলাকে আরও সুন্দর করে তুলবে।',
    ],
    ribbon: 'আপনাদের আগমন একান্ত কাম্য',
    polaroids: [
      { photo: photos.coupleBouquet, caption: 'ফুলেল শুভেচ্ছা' },
      { photo: photos.brideMehendi, caption: 'মেহেন্দির রঙে' },
    ],
  },

  events: {
    eyebrow: 'অনুষ্ঠান সূচি',
    title: 'দুটি শুভ দিন',
    list: [
      {
        icon: 'agni',
        title: 'শুভ বিবাহ',
        date: '৯ই ফাল্গুন ১৪৩৩',
        english: 'ইং ২২ ফেব্রুয়ারি ২০২৭',
        weekday: 'সোমবার',
        time: '',
        place: 'নিজ বাসভবন, উনসানী গোয়ালবাটী',
      },
      {
        icon: 'thali',
        title: 'বৌভাত',
        date: '১১ই ফাল্গুন ১৪৩৩',
        english: 'ইং ২৪ ফেব্রুয়ারি ২০২৭',
        weekday: 'বুধবার',
        time: '',
        place: '',
      },
    ],
  },

  gallery: {
    eyebrow: 'স্মৃতির পাতা',
    title: 'ছবির অ্যালবাম',
    hint: 'বড় করে দেখতে ছবিতে ছুঁয়ে দিন',
    // Shown as an even grid of same-size tiles: 2 across on phones, 3 across on bigger screens.
    // `pos` picks which part of the photo stays in the tile (the full photo opens on tap).
    // `title` and `line` are the caption under each photo (also shown in the big viewer).
    photos: [
      {
        ...photos.coupleBouquet,
        pos: '50% 50%',
        title: 'হাঁটু গেড়ে মনের কথা',
        line: 'ফুলের তোড়া হাতে, না-বলা কথাটা সেদিন বলেই ফেলা।',
      },
      {
        ...photos.coupleFrame,
        pos: '50% 30%',
        title: 'ফ্রেমে বাঁধা স্বপ্ন',
        line: 'নিজেদের ছবি হাতে, ভবিষ্যৎটা যেন আগেই ফ্রেমে বাঁধা।',
      },
      {
        ...photos.brideGopal,
        pos: '50% 20%',
        title: 'গোপালের আশীর্বাদ',
        line: 'কোলে আদরের গোপাল, নতুন সংসারের প্রথম আশীর্বাদ।',
      },
      {
        ...photos.groomSuit,
        pos: '50% 10%',
        title: 'আজ স্যুট, কাল টোপর',
        line: 'কেতাদুরস্ত বর, ক’দিন পরেই মাথায় উঠবে টোপর।',
      },
      {
        ...photos.brideGreen,
        pos: '50% 20%',
        title: 'মেয়েবেলার মিষ্টি সাজ',
        line: 'সবুজ শাড়ি, পুঁতির মালা, মেয়েবেলার শেষ রঙিন দিনগুলো।',
      },
      {
        ...photos.brideMehendi,
        pos: '50% 18%',
        title: 'লাল গোলাপের লাজুক হাসি',
        line: 'খোঁপায় গোলাপ, হাতে মেহেন্দি, শুভ দিনের অপেক্ষা।',
      },
      // `wide` spans the whole row
      {
        ...photos.brideParents,
        pos: '50% 40%',
        wide: true,
        title: 'মা-বাবার আশীর্বাদ',
        line: 'বাবা-মায়ের আদরের মেয়ে, এবার নতুন ঘরের লক্ষ্মী।',
      },
    ],
  },

  venue: {
    eyebrow: 'বিবাহের স্থান',
    title: 'নিজ বাসভবন',
    lines: ['উনসানী, গোয়ালবাটী', 'পো: উনসানী · থানা: সাঁতরাগাছি', 'জেলা: হাওড়া – ৭১১৩০২'],
    copyText: 'নিজ বাসভবন, উনসানী গোয়ালবাটী, পো: উনসানী, থানা: সাঁতরাগাছি, জেলা: হাওড়া – ৭১১৩০২',
    mapUrl: 'https://maps.app.goo.gl/qPmHDfMgipRbyfng8',
    phone: '', // e.g. '+919876543210' — leave empty to hide the call button
    routesTitle: 'পথনির্দেশ',
    routes: [
      {
        mode: 'train',
        title: 'ট্রেনে এলে',
        text: 'হাওড়া স্টেশন হইতে দক্ষিণ পূর্ব রেলে মৌড়ীগ্রাম স্টেশনে নামিয়া ৫ মিনিটের হাঁটা পথ।',
      },
      {
        mode: 'bus',
        title: 'বাসে এলে',
        text: 'হাওড়া হইতে আন্দুল গামী যে কোনো বাসে নিমতলা স্টপেজে নামিয়া পূর্বদিকে ৭ মিনিটের হাঁটা পথ।',
      },
    ],
  },

  // Kolkata scene between the venue and the closing
  kolkata: {
    eyebrow: 'তিলোত্তমার শুভেচ্ছা',
    title: 'হাওড়া ব্রিজ পেরিয়ে চলে আসুন',
  },

  closing: {
    photo: photos.coupleFrame,
    eyebrow: 'শেষ কথা',
    quote:
      '“সাত পাকে বাঁধা পড়ুক দুটি জীবন, এক সুরে মিলুক দুটি মন — আপনাদের আশীর্বাদেই সার্থক হোক এই শুভ মিলন।”',
    signPre: 'আপনাদের অপেক্ষায়,',
    sign: 'মাল পরিবার',
    footer: ['॥ শুভ বিবাহ ॥', '৯ই ফাল্গুন ১৪৩৩ · ২২ · ০২ · ২০২৭'],
  },

  // Put an audio file at public/music.mp3 to get soft background music.
  // If the file is missing, the music button simply does not appear.
  music: 'music.mp3',
};
