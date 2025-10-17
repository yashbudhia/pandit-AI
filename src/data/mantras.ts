export interface Mantra {
  id: string;
  title: string;
  sanskrit: string;
  transliteration: string;
  meaning: {
    en: string;
    hi: string;
    kn: string;
  };
  benefits: string[];
  usage: string;
  deity: string;
  category: string;
}

export const mantrasDatabase: Mantra[] = [
  {
    id: 'om-namah-shivaya',
    title: 'Om Namah Shivaya',
    sanskrit: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    meaning: {
      en: 'I bow to Lord Shiva, the auspicious one who is the transformer and destroyer of evil',
      hi: 'मैं भगवान शिव को नमन करता हूं, जो शुभ हैं और बुराई के परिवर्तनकर्ता और विनाशक हैं',
      kn: 'ಶುಭವಾದ ಮತ್ತು ದುಷ್ಟತ್ವವನ್ನು ಪರಿವರ್ತಿಸುವ ಮತ್ತು ನಾಶಪಡಿಸುವ ಶಿವನಿಗೆ ನಾನು ನಮನ ಮಾಡುತ್ತೇನೆ',
    },
    benefits: [
      'Inner peace and spiritual growth',
      'Removal of negative energies',
      'Mental clarity and focus',
      'Protection from obstacles',
    ],
    usage: 'Chant 108 times during meditation, especially on Mondays or during Shivaratri',
    deity: 'Lord Shiva',
    category: 'Shaivite',
  },
  {
    id: 'gayatri-mantra',
    title: 'Gayatri Mantra',
    sanskrit: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्',
    transliteration:
      'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat',
    meaning: {
      en: 'We meditate on the glory of the Creator who has created the universe, who is worthy of worship, who is the embodiment of knowledge and light, who removes all sins and ignorance. May He enlighten our intellect.',
      hi: 'हम उस सृष्टिकर्ता की महिमा का ध्यान करते हैं जिसने ब्रह्मांड की रचना की है, जो पूजा के योग्य है, जो ज्ञान और प्रकाश का अवतार है, जो सभी पापों और अज्ञान को दूर करता है। वह हमारी बुद्धि को प्रबुद्ध करे।',
      kn: 'ವಿಶ್ವವನ್ನು ಸೃಷ್ಟಿಸಿದ, ಪೂಜೆಗೆ ಅರ್ಹನಾದ, ಜ್ಞಾನ ಮತ್ತು ಬೆಳಕಿನ ಮೂರ್ತಿಯಾದ ಸೃಷ್ಟಿಕರ್ತನ ಮಹಿಮೆಯನ್ನು ನಾವು ಧ್ಯಾನಿಸುತ್ತೇವೆ. ಅವನು ನಮ್ಮ ಬುದ್ಧಿಯನ್ನು ಪ್ರಕಾಶಗೊಳಿಸಲಿ.',
    },
    benefits: [
      'Enhances wisdom and intellect',
      'Brings divine light into life',
      'Purifies mind and soul',
      'Awakens spiritual consciousness',
    ],
    usage: 'Best chanted at sunrise, 3, 9, 27, or 108 times for spiritual awakening',
    deity: 'Sun God (Savitr)',
    category: 'Vedic',
  },
  {
    id: 'om-gam-ganapataye',
    title: 'Ganesha Mantra',
    sanskrit: 'ॐ गं गणपतये नमः',
    transliteration: 'Om Gam Ganapataye Namaha',
    meaning: {
      en: 'I bow to Lord Ganesha, the remover of obstacles',
      hi: 'मैं भगवान गणेश को नमन करता हूं, जो बाधाओं को दूर करने वाले हैं',
      kn: 'ಅಡೆತಡೆಗಳನ್ನು ತೆಗೆದುಹಾಕುವ ಗಣೇಶನಿಗೆ ನಾನು ನಮನ ಮಾಡುತ್ತೇನೆ',
    },
    benefits: [
      'Removes obstacles in life',
      'Brings success in new ventures',
      'Enhances wisdom and intellect',
      'Protection and blessings',
    ],
    usage: 'Chant before starting any new endeavor or at the beginning of the day',
    deity: 'Lord Ganesha',
    category: 'Ganapatya',
  },
  {
    id: 'om-namo-narayanaya',
    title: 'Narayana Mantra',
    sanskrit: 'ॐ नमो नारायणाय',
    transliteration: 'Om Namo Narayanaya',
    meaning: {
      en: 'I bow to Lord Narayana (Vishnu), the supreme consciousness that pervades all',
      hi: 'मैं भगवान नारायण (विष्णु) को नमन करता हूं, जो सर्वव्यापी परम चेतना हैं',
      kn: 'ಎಲ್ಲವನ್ನೂ ವ್ಯಾಪಿಸಿರುವ ಪರಮ ಪುರುಷ ನಾರಾಯಣನಿಗೆ ನಾನು ನಮನ ಮಾಡುತ್ತೇನೆ',
    },
    benefits: [
      'Protection and preservation',
      'Harmony and balance',
      'Divine grace and compassion',
      'Liberation and moksha',
    ],
    usage: 'Chant throughout the day for divine protection and inner peace',
    deity: 'Lord Vishnu',
    category: 'Vaishnava',
  },
  {
    id: 'om-shakti',
    title: 'Shakti Mantra',
    sanskrit: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे',
    transliteration: 'Om Aim Hreem Kleem Chamundaye Vichche',
    meaning: {
      en: 'Salutations to the fierce aspect of Divine Mother Chamunda, destroyer of evil',
      hi: 'दुष्टों का नाश करने वाली दिव्य माता चामुंडा के उग्र रूप को नमस्कार',
      kn: 'ದುಷ್ಟರನ್ನು ನಾಶಪಡಿಸುವ ದಿವ್ಯ ತಾಯಿ ಚಾಮುಂಡೆಯ ಉಗ್ರ ರೂಪಕ್ಕೆ ನಮಸ್ಕಾರ',
    },
    benefits: [
      'Removes negative energies',
      'Empowers feminine energy',
      'Grants courage and strength',
      'Protection from enemies',
    ],
    usage: 'Chant during Navaratri or when seeking divine feminine power',
    deity: 'Goddess Chamunda (Durga)',
    category: 'Shakta',
  },
];
