export type Language = 'en' | 'hi' | 'kn';

export interface Translations {
  nav: {
    home: string;
    features: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  features: {
    title: string;
    rag: {
      title: string;
      description: string;
    };
    mantras: {
      title: string;
      description: string;
    };
    personas: {
      title: string;
      description: string;
    };
    multilingual: {
      title: string;
      description: string;
    };
  };
  about: {
    title: string;
    description: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      features: 'Features',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      title: 'Pandi AI',
      subtitle: 'Your Spiritual AI Companion',
      cta: 'Begin Your Spiritual Journey',
    },
    features: {
      title: 'Features',
      rag: {
        title: 'AI-Powered Knowledge Base',
        description: 'Access a comprehensive database of Hindu mantras, scriptures, and spiritual wisdom powered by advanced RAG technology.',
      },
      mantras: {
        title: 'Sacred Mantras',
        description: 'Explore thousands of mantras with meanings, pronunciations, and guidance on when and how to chant them.',
      },
      personas: {
        title: 'Personalized Guidance',
        description: 'Interact with AI personas representing different spiritual guides to receive personalized advice and wisdom.',
      },
      multilingual: {
        title: 'Multilingual Support',
        description: 'Experience spiritual guidance in your preferred language - English, Hindi, or Kannada.',
      },
    },
    about: {
      title: 'About Pandi AI',
      description: 'Pandi AI is your companion on the path of spirituality, bringing ancient Hindu wisdom and mantras to the modern age through cutting-edge AI technology.',
    },
  },
  hi: {
    nav: {
      home: 'मुखपृष्ठ',
      features: 'विशेषताएं',
      about: 'हमारे बारे में',
      contact: 'संपर्क करें',
    },
    hero: {
      title: 'पंडी एआई',
      subtitle: 'आपका आध्यात्मिक एआई साथी',
      cta: 'अपनी आध्यात्मिक यात्रा शुरू करें',
    },
    features: {
      title: 'विशेषताएं',
      rag: {
        title: 'एआई-संचालित ज्ञान आधार',
        description: 'उन्नत RAG तकनीक द्वारा संचालित हिंदू मंत्रों, धर्मग्रंथों और आध्यात्मिक ज्ञान के व्यापक डेटाबेस तक पहुंचें।',
      },
      mantras: {
        title: 'पवित्र मंत्र',
        description: 'हजारों मंत्रों को उनके अर्थ, उच्चारण और कब और कैसे जाप करें के मार्गदर्शन के साथ खोजें।',
      },
      personas: {
        title: 'व्यक्तिगत मार्गदर्शन',
        description: 'व्यक्तिगत सलाह और ज्ञान प्राप्त करने के लिए विभिन्न आध्यात्मिक गुरुओं का प्रतिनिधित्व करने वाले एआई व्यक्तित्वों के साथ बातचीत करें।',
      },
      multilingual: {
        title: 'बहुभाषी समर्थन',
        description: 'अपनी पसंदीदा भाषा में आध्यात्मिक मार्गदर्शन का अनुभव करें - अंग्रेजी, हिंदी या कन्नड़।',
      },
    },
    about: {
      title: 'पंडी एआई के बारे में',
      description: 'पंडी एआई आध्यात्मिकता के पथ पर आपका साथी है, जो अत्याधुनिक एआई तकनीक के माध्यम से प्राचीन हिंदू ज्ञान और मंत्रों को आधुनिक युग में लाता है।',
    },
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      features: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
    },
    hero: {
      title: 'ಪಂಡಿ ಎಐ',
      subtitle: 'ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಎಐ ಸಹಚರ',
      cta: 'ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
    },
    features: {
      title: 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      rag: {
        title: 'ಎಐ-ಚಾಲಿತ ಜ್ಞಾನ ಆಧಾರ',
        description: 'ಸುಧಾರಿತ RAG ತಂತ್ರಜ್ಞಾನದಿಂದ ನಡೆಸಲ್ಪಡುವ ಹಿಂದೂ ಮಂತ್ರಗಳು, ಗ್ರಂಥಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಜ್ಞಾನದ ಸಮಗ್ರ ಡೇಟಾಬೇಸ್‌ಗೆ ಪ್ರವೇಶ.',
      },
      mantras: {
        title: 'ಪವಿತ್ರ ಮಂತ್ರಗಳು',
        description: 'ಅರ್ಥಗಳು, ಉಚ್ಚಾರಣೆಗಳು ಮತ್ತು ಯಾವಾಗ ಮತ್ತು ಹೇಗೆ ಪಠಿಸಬೇಕು ಎಂಬ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಸಾವಿರಾರು ಮಂತ್ರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
      },
      personas: {
        title: 'ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನ',
        description: 'ವೈಯಕ್ತಿಕ ಸಲಹೆ ಮತ್ತು ಜ್ಞಾನವನ್ನು ಪಡೆಯಲು ವಿವಿಧ ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶಕರನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಎಐ ವ್ಯಕ್ತಿತ್ವಗಳೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಿ.',
      },
      multilingual: {
        title: 'ಬಹುಭಾಷಾ ಬೆಂಬಲ',
        description: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯಲ್ಲಿ ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ಅನುಭವಿಸಿ - ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಅಥವಾ ಕನ್ನಡ.',
      },
    },
    about: {
      title: 'ಪಂಡಿ ಎಐ ಬಗ್ಗೆ',
      description: 'ಪಂಡಿ ಎಐ ಆಧ್ಯಾತ್ಮಿಕತೆಯ ಹಾದಿಯಲ್ಲಿ ನಿಮ್ಮ ಸಹಚರವಾಗಿದೆ, ಅತ್ಯಾಧುನಿಕ ಎಐ ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ ಪ್ರಾಚೀನ ಹಿಂದೂ ಜ್ಞಾನ ಮತ್ತು ಮಂತ್ರಗಳನ್ನು ಆಧುನಿಕ ಯುಗಕ್ಕೆ ತರುತ್ತದೆ.',
    },
  },
};
