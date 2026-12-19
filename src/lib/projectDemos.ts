export type FindItItemType = 'All' | 'Found' | 'Lost';
export type FindItStatus = 'Active Search' | 'Pending Match' | 'CCTV Escalation' | 'Recovered';

export interface FindItDemoItem {
  id: string;
  type: 'Found' | 'Lost';
  title: string;
  zone: string;
  status: FindItStatus;
}

export const INITIAL_FINDIT_ITEMS: FindItDemoItem[] = [
  {
    id: 'FI-201',
    type: 'Found',
    title: 'Scientific Calculator (fx-991)',
    zone: 'Academic Block 34',
    status: 'Pending Match',
  },
  {
    id: 'FI-202',
    type: 'Lost',
    title: 'Navy Canvas Backpack',
    zone: 'Central Library',
    status: 'Active Search',
  },
  {
    id: 'FI-203',
    type: 'Found',
    title: 'Student ID & Keychain',
    zone: 'Uni Center Courtyard',
    status: 'Pending Match',
  },
  {
    id: 'FI-204',
    type: 'Lost',
    title: 'Black Wireless Earbuds Case',
    zone: 'Engineering Lab',
    status: 'CCTV Escalation',
  },
];

export function nextFindItStatus(current: FindItStatus): FindItStatus {
  const order: FindItStatus[] = ['Active Search', 'Pending Match', 'CCTV Escalation', 'Recovered'];
  const idx = order.indexOf(current);
  if (idx === -1 || idx === order.length - 1) return 'Recovered';
  return order[idx + 1];
}

export function filterFindItItems(
  items: FindItDemoItem[],
  query: string,
  typeFilter: FindItItemType,
): FindItDemoItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (typeFilter !== 'All' && item.type !== typeFilter) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.zone.toLowerCase().includes(q) ||
      item.id.toLowerCase().includes(q)
    );
  });
}

export interface PeerGearItem {
  id: string;
  name: string;
  owner: string;
  category: string;
  windowLabel: string;
  otp: string;
}

export const PEERGEAR_DEMO_ITEMS: PeerGearItem[] = [
  {
    id: 'PG-01',
    name: 'Mirrorless Camera & Tripod Kit',
    owner: 'Campus Media Club Peer',
    category: 'Media',
    windowLabel: 'Thu – Sun',
    otp: '482 910',
  },
  {
    id: 'PG-02',
    name: 'Arduino & Sensor Prototyping Kit',
    owner: 'CSE 3rd Year Peer',
    category: 'Hardware',
    windowLabel: 'Mon – Wed',
    otp: '739 104',
  },
  {
    id: 'PG-03',
    name: 'USB Studio Condenser Microphone',
    owner: 'Podcast Society Peer',
    category: 'Audio',
    windowLabel: 'Fri – Sun',
    otp: '615 283',
  },
];

export type SaathiLang = 'en' | 'hi' | 'pa';
export type SaathiMode = 'DO' | 'TEACH' | 'GET HELP';

export interface SaathiModeCopy {
  heading: string;
  promptLabel: string;
  steps: string[];
}

export const SAATHI_TRANSLATIONS: Record<
  SaathiLang,
  {
    languageName: string;
    greeting: string;
    readAloudLabel: string;
    modes: Record<SaathiMode, SaathiModeCopy>;
  }
> = {
  en: {
    languageName: 'English',
    greeting: 'Choose how you would like help today',
    readAloudLabel: 'Reading step aloud',
    modes: {
      DO: {
        heading: 'Connect to Home Wi-Fi',
        promptLabel: 'Guided Action',
        steps: [
          'Swipe down gently from the top of your phone screen.',
          'Tap the Wi-Fi icon until it highlights in blue.',
          'Select your home network name and enter your password.',
        ],
      },
      TEACH: {
        heading: 'Make Screen Text Easier to Read',
        promptLabel: 'Calm Lesson',
        steps: [
          'Open the Settings app with the gear icon.',
          'Tap Display, then choose Font Size.',
          'Slide the dot right until words feel comfortable.',
        ],
      },
      'GET HELP': {
        heading: 'Ask Saathi Using Your Voice',
        promptLabel: 'Voice Support',
        steps: [
          'Tap the blue microphone button below.',
          'Speak naturally, such as: "How do I send a photo?"',
          'Saathi shows one clear action card at a time.',
        ],
      },
    },
  },
  hi: {
    languageName: 'हिंदी',
    greeting: 'आज आप किस तरह की मदद चाहते हैं?',
    readAloudLabel: 'चरण पढ़कर सुनाया जा रहा है',
    modes: {
      DO: {
        heading: 'घर के वाई-फाई (Wi-Fi) से जुड़ें',
        promptLabel: 'सरल कदम',
        steps: [
          'फ़ोन की स्क्रीन को ऊपर से धीरे से नीचे स्वाइप करें।',
          'वाई-फाई बटन पर टैप करें जब तक वह नीला न हो जाए।',
          'अपने घर का नेटवर्क चुनें और पासवर्ड डालें।',
        ],
      },
      TEACH: {
        heading: 'स्क्रीन के अक्षर बड़े करना सीखें',
        promptLabel: 'आसान सीख',
        steps: [
          'गियर वाले आइकन पर टैप करके Settings खोलें।',
          'Display चुनें और फिर Font Size पर टैप करें।',
          'अक्षरों को आरामदायक आकार तक दाईं ओर बढ़ाएं।',
        ],
      },
      'GET HELP': {
        heading: 'आवाज़ से साथी से पूछें',
        promptLabel: 'वॉइस सहायता',
        steps: [
          'नीचे दिए गए नीले माइक्रोफ़ोन बटन को दबाएं।',
          'अपनी भाषा में बोलें, जैसे: "फ़ोटो कैसे भेजें?"',
          'साथी एक बार में केवल एक आसान कार्ड दिखाएगा।',
        ],
      },
    },
  },
  pa: {
    languageName: 'ਪੰਜਾਬੀ',
    greeting: 'ਅੱਜ ਤੁਸੀਂ ਕਿਹੜੀ ਮਦਦ ਚਾਹੁੰਦੇ ਹੋ?',
    readAloudLabel: 'ਕਦਮ ਉੱਚੀ ਪੜ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ',
    modes: {
      DO: {
        heading: 'ਘਰ ਦੇ Wi-Fi ਨਾਲ ਜੁੜੋ',
        promptLabel: 'ਸਿੱਧਾ ਕਦਮ',
        steps: [
          'ਫ਼ੋਨ ਦੀ ਸਕਰੀਨ ਨੂੰ ਉੱਪਰੋਂ ਹੇਠਾਂ ਵੱਲ ਹੌਲੀ ਸਵਾਈਪ ਕਰੋ।',
          'Wi-Fi ਬਟਨ ਤੇ ਟੈਪ ਕਰੋ ਜਦ ਤੱਕ ਇਹ ਨੀਲਾ ਨਾ ਹੋ ਜਾਵੇ।',
          'ਆਪਣੇ ਘਰ ਦਾ ਨੈੱਟਵਰਕ ਚੁਣੋ ਅਤੇ ਪਾਸਵਰਡ ਭਰੋ।',
        ],
      },
      TEACH: {
        heading: 'ਅੱਖਰਾਂ ਦਾ ਆਕਾਰ ਵੱਡਾ ਕਰਨਾ ਸਿੱਖੋ',
        promptLabel: 'ਆਸਾਨ ਪਾਠ',
        steps: [
          'ਗਿਅਰ ਵਾਲੇ ਆਈਕਨ ਰਾਹੀਂ Settings ਖੋਲ੍ਹੋ।',
          'Display ਚੁਣੋ ਅਤੇ Font Size ਤੇ ਟੈਪ ਕਰੋ।',
          'ਅੱਖਰ ਸਾਫ਼ ਦਿੱਸਣ ਤੱਕ ਸਲਾਈਡਰ ਸੱਜੇ ਖਿਸਕਾਓ।',
        ],
      },
      'GET HELP': {
        heading: 'ਆਪਣੀ ਆਵਾਜ਼ ਨਾਲ ਪੁੱਛੋ',
        promptLabel: 'ਆਵਾਜ਼ ਮਦਦ',
        steps: [
          'ਹੇਠਾਂ ਦਿੱਤੇ ਨੀਲੇ ਮਾਈਕ ਬਟਨ ਤੇ ਟੈਪ ਕਰੋ।',
          'ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ, ਜਿਵੇਂ: "ਫ਼ੋਟੋ ਕਿਵੇਂ ਭੇਜੀਏ?"',
          'ਸਾਥੀ ਇੱਕ ਸਮੇਂ ਇੱਕ ਸਾਫ਼ ਕਦਮ ਦਿਖਾਏਗਾ।',
        ],
      },
    },
  },
};

export interface ShopWiseScenario {
  id: string;
  label: string;
  userQuery: string;
  priorityOptions: string[];
  recommendedByPriority: Record<
    string,
    {
      pickName: string;
      reason: string;
      optionA: { name: string; highlight: string; traits: [string, string][] };
      optionB: { name: string; highlight: string; traits: [string, string][] };
    }
  >;
}

export const SHOPWISE_SCENARIOS: ShopWiseScenario[] = [
  {
    id: 'laptop-sleeve',
    label: 'Commute Laptop Sleeve',
    userQuery: 'Need a lightweight 14-inch laptop sleeve for rainy campus walks with charger space.',
    priorityOptions: ['Rain Protection', 'Cable Storage', 'Slim Portability'],
    recommendedByPriority: {
      'Rain Protection': {
        pickName: 'Sample Option A — Weather-Sealed Sleeve',
        reason: 'Sealed seam zipper and coated exterior resist sudden rain during campus walks.',
        optionA: {
          name: 'Sample Option A — Weather-Sealed Sleeve',
          highlight: 'Best match for Rain Protection',
          traits: [
            ['Shell', 'Water-resistant coated TPU'],
            ['Pocket', 'Front zippered charger slot'],
            ['Weight', 'Lightweight slim profile'],
          ],
        },
        optionB: {
          name: 'Sample Option B — Structured Tech Folio',
          highlight: 'Extra internal organization',
          traits: [
            ['Shell', 'Splash-resistant woven nylon'],
            ['Pocket', 'Dual organizer + notebook bay'],
            ['Weight', 'Medium padded carry'],
          ],
        },
      },
      'Cable Storage': {
        pickName: 'Sample Option B — Structured Tech Folio',
        reason: 'Dedicated dual-compartment organizer separates power brick, mouse, and notes cleanly.',
        optionA: {
          name: 'Sample Option A — Weather-Sealed Sleeve',
          highlight: 'Simpler single front pouch',
          traits: [
            ['Shell', 'Water-resistant coated TPU'],
            ['Pocket', 'Single slim charger pocket'],
            ['Weight', 'Lightweight slim profile'],
          ],
        },
        optionB: {
          name: 'Sample Option B — Structured Tech Folio',
          highlight: 'Best match for Cable Storage',
          traits: [
            ['Shell', 'Splash-resistant woven nylon'],
            ['Pocket', 'Dual organizer + mouse loops'],
            ['Weight', 'Medium padded carry'],
          ],
        },
      },
      'Slim Portability': {
        pickName: 'Sample Option A — Weather-Sealed Sleeve',
        reason: 'Slides easily inside a daily college backpack without adding bulky dividers.',
        optionA: {
          name: 'Sample Option A — Weather-Sealed Sleeve',
          highlight: 'Best match for Slim Portability',
          traits: [
            ['Shell', 'Flexible low-profile shell'],
            ['Pocket', 'Flat charger sleeve'],
            ['Weight', 'Ultra-slim backpack fit'],
          ],
        },
        optionB: {
          name: 'Sample Option B — Structured Tech Folio',
          highlight: 'Standalone hand-carry folio',
          traits: [
            ['Shell', 'Rigid EVA corner frame'],
            ['Pocket', 'Expandable accessory bay'],
            ['Weight', 'Thicker standalone carry'],
          ],
        },
      },
    },
  },
  {
    id: 'study-keyboard',
    label: 'Coding Keyboard',
    userQuery: 'Looking for a compact wireless keyboard for library coding sessions without loud keys.',
    priorityOptions: ['Quiet Typing', 'Multi-Device Switch', 'Compact Desk Fit'],
    recommendedByPriority: {
      'Quiet Typing': {
        pickName: 'Sample Option A — Silent Tactile 75%',
        reason: 'Dampened low-noise switches keep library and dorm study sessions distraction-free.',
        optionA: {
          name: 'Sample Option A — Silent Tactile 75%',
          highlight: 'Best match for Quiet Typing',
          traits: [
            ['Acoustics', 'Sound-dampened silent switches'],
            ['Layout', '75% with function row'],
            ['Pairing', 'Bluetooth + USB-C wired'],
          ],
        },
        optionB: {
          name: 'Sample Option B — Low-Profile 65%',
          highlight: 'Crisp travel-focused deck',
          traits: [
            ['Acoustics', 'Light audible tactile snap'],
            ['Layout', 'Ultra-compact 65%'],
            ['Pairing', '3-host instant switching'],
          ],
        },
      },
      'Multi-Device Switch': {
        pickName: 'Sample Option B — Low-Profile 65%',
        reason: 'Dedicated 3-channel shortcut keys switch smoothly between laptop, tablet, and phone.',
        optionA: {
          name: 'Sample Option A — Silent Tactile 75%',
          highlight: 'Standard single-host toggle',
          traits: [
            ['Acoustics', 'Sound-dampened silent switches'],
            ['Layout', '75% with function row'],
            ['Pairing', 'Bluetooth + USB-C wired'],
          ],
        },
        optionB: {
          name: 'Sample Option B — Low-Profile 65%',
          highlight: 'Best match for Multi-Device Switch',
          traits: [
            ['Acoustics', 'Light audible tactile snap'],
            ['Layout', 'Ultra-compact 65%'],
            ['Pairing', '3-host instant switching'],
          ],
        },
      },
      'Compact Desk Fit': {
        pickName: 'Sample Option B — Low-Profile 65%',
        reason: 'Narrow footprint frees up notebook space on small lecture-hall or cafe tables.',
        optionA: {
          name: 'Sample Option A — Silent Tactile 75%',
          highlight: 'Keeps dedicated F1-F12 row',
          traits: [
            ['Acoustics', 'Sound-dampened silent switches'],
            ['Layout', '75% with function row'],
            ['Pairing', 'Bluetooth + USB-C wired'],
          ],
        },
        optionB: {
          name: 'Sample Option B — Low-Profile 65%',
          highlight: 'Best match for Compact Desk Fit',
          traits: [
            ['Acoustics', 'Light audible tactile snap'],
            ['Layout', 'Ultra-compact 65%'],
            ['Pairing', '3-host instant switching'],
          ],
        },
      },
    },
  },
];
