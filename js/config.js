/**
 * KeepRemind Website Configuration
 * Single source of truth for contact details, modules, and language previews.
 * Update URLs here once deployed if needed.
 */
window.KEEPREMIND_CONFIG = {
  appName: 'KeepRemind',
  supportEmail: 'keepremind.support@gmail.com',
  version: '1.0.0',

  modules: {
    lifepocket: {
      badge: 'LifePocket',
      title: 'Bills, warranties & subscriptions in one clean pocket.',
      description:
        'Track utility due dates, purchase receipts, product warranties, and recurring subscriptions with early advance alerts before money or coverage slips away.',
      features: [
        'Smart OCR autofill from camera photos and PDF bills',
        'Advance due reminders (such as 30, 7, and 1 day before)',
        'One-tap Mark Paid & automatic archive of past cycles',
        'Attach receipts and warranty cards directly to every record',
      ],
      note: 'KeepRemind helps you track due dates and records — it does not process payments or connect to banks.',
      accent: '#5b4ef5',
      accentSoft: 'rgba(91, 78, 245, 0.14)',
      accentGlow: 'rgba(91, 78, 245, 0.30)',
      image: 'assets/images/screen-home.png',
      alt: 'KeepRemind LifePocket dashboard showing bills, warranties, subscriptions, and payments',
    },
    callalert: {
      badge: 'CallAlert',
      title: 'Never miss a family, doctor, or client follow-up call.',
      description:
        'Schedule One-Time or Daily Call reminders with a contact name, phone number, and exact time. When it rings, tap Call to jump straight to your dialpad.',
      features: [
        'One-Time and Daily recurring call reminder schedules',
        'Direct dialpad shortcut on cards, notifications & alarm screens',
        'Notification Mode or full-screen ringing Alarm Mode on Android',
        'Completed calls stay clean and tucked inside View All history',
      ],
      note: 'CallAlert opens your phone’s native dialpad pre-filled with the number — it never places calls automatically.',
      accent: '#0d9488',
      accentSoft: 'rgba(13, 148, 136, 0.13)',
      accentGlow: 'rgba(13, 148, 136, 0.28)',
      image: 'assets/images/screen-callalert.png',
      alt: 'KeepRemind CallAlert screen showing family, doctor, work, and one-time call reminders',
    },
    docalert: {
      badge: 'DocAlert',
      title: 'Stay ahead of every licence, RC, passport & ID record.',
      description:
        'Store details for Driving Licences, Vehicle RC/PUC, Passports, Visas, Aadhaar, PAN, and certificates — with optional lifetime mode for IDs that never expire.',
      features: [
        'Photo & PDF OCR reading for numbers, issue & expiry dates',
        'Permanent / No Expiry toggle for Aadhaar, PAN & lifetime IDs',
        'Early renewal alerts before deadlines and late penalties hit',
        'One-tap renew flow that preserves past document history',
      ],
      note: 'DocAlert stores user-managed copies and reminders — it does not verify or renew government documents.',
      accent: '#d97706',
      accentSoft: 'rgba(217, 119, 6, 0.14)',
      accentGlow: 'rgba(217, 119, 6, 0.28)',
      image: 'assets/images/screen-docalert.png',
      alt: 'KeepRemind DocAlert screen showing identity, vehicle, travel, and official document categories',
    },
    medicinecare: {
      badge: 'MedicineCare',
      title: 'Calm daily dose reminders & caregiver updates.',
      description:
        'Organize prescriptions with dosage, meal instructions, and optional course end dates. Track taken, pending, and skipped doses without visual clutter.',
      features: [
        'Dosage, meal instructions & flexible start/end schedules',
        'Notification Mode or continuous Android lock-screen Alarm Mode',
        'Take, Snooze & Stop controls right from the reminder screen',
        'Manual share sheet alerts to update a family caregiver anytime',
      ],
      note: 'MedicineCare is a personal reminder tool only — not medical advice, diagnosis, or emergency monitoring.',
      accent: '#e11d48',
      accentSoft: 'rgba(225, 29, 72, 0.12)',
      accentGlow: 'rgba(225, 29, 72, 0.26)',
      image: 'assets/images/screen-medicinecare.png',
      alt: 'KeepRemind MedicineCare screen showing daily dose tracking and prescription schedules',
    },
  },

  languages: {
    en: { label: 'English', text: 'Never miss an expiry or bill' },
    hi: { label: 'हिन्दी (Hindi)', text: 'किसी भी एक्सपायरी या बिल को न चूकें' },
    te: { label: 'తెలుగు (Telugu)', text: 'ఏ గడువు లేదా బిల్లును మిస్ కాకండి' },
    ta: { label: 'தமிழ் (Tamil)', text: 'எந்த காலாவதியையும் பில்லையும் தவறவிடாதீர்கள்' },
    kn: { label: 'ಕನ್ನಡ (Kannada)', text: 'ಯಾವುದೇ ಗಡುವು ಅಥವಾ ಬಿಲ್ ತಪ್ಪಿಸಿಕೊಳ್ಳಬೇಡಿ' },
    ml: { label: 'മലയാളം (Malayalam)', text: 'ഒരു കാലാവധിയോ ബില്ലോ നഷ്ടപ്പെടുത്തരുത്' },
  },
};
