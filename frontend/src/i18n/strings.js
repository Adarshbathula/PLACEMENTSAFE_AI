export const strings = {
  en: {
    brand: 'PlacementSafe AI',
    tagline: 'Protecting Students from Fake Jobs, Internship Scams & Placement Fraud',
    dashboard: 'Dashboard',
    scanners: 'Scanners',
    reports: 'Reports',
    community: 'Community',
    settings: 'Settings',
    profile: 'Profile',
  },
  hi: {
    brand: 'प्लेसमेंटसेफ एआई',
    tagline: 'फर्जी जॉब, इंटर्नशिप और प्लेसमेंट फ्रॉड से छात्रों की सुरक्षा',
    dashboard: 'डैशबोर्ड',
    scanners: 'स्कैनर',
    reports: 'रिपोर्ट्स',
    community: 'कम्युनिटी',
    settings: 'सेटिंग्स',
    profile: 'प्रोफाइल',
  },
  te: {
    brand: 'ప్లేస్‌మెంట్‌సేఫ్ AI',
    tagline: 'నకిలీ ఉద్యోగాలు, ఇంటర్న్‌షిప్ మోసాలు, ప్లేస్‌మెంట్ ఫ్రాడ్ నుండి విద్యార్థుల రక్షణ',
    dashboard: 'డాష్‌బోర్డ్',
    scanners: 'స్కానర్లు',
    reports: 'రిపోర్ట్స్',
    community: 'కమ్యూనిటీ',
    settings: 'సెట్టింగ్స్',
    profile: 'ప్రొఫైల్',
  },
}

export function t(lang = 'en', key) {
  return strings[lang]?.[key] || strings.en[key] || key
}
