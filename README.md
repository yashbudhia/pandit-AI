# Pandi AI – Your Spiritual AI Companion 🕉️

A beautiful Next.js landing page featuring a multilingual spiritual AI companion powered by RAG (Retrieval-Augmented Generation) technology.

## ✨ Features

- **Multi-Language Support**: Switch seamlessly between English, Hindi (हिंदी), and Kannada (ಕನ್ನಡ)
- **RAG Knowledge Base**: Comprehensive database of Hindu mantras, scriptures, and spiritual wisdom
- **AI Personas**: Interact with different spiritual guides (Guru Saraswati, Pandit Vishnu, Swami Ananda, Devi Shakti)
- **Smooth Animations**: Built with Framer Motion for stunning scroll and zoom animations
- **Responsive Design**: Beautiful UI that works on all devices

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with LanguageProvider
│   ├── page.tsx         # Main landing page
│   └── globals.css      # Global styles with gradients
├── components/
│   ├── Navbar.tsx       # Multi-language navbar
│   ├── Hero.tsx         # Hero section with animations
│   ├── Features.tsx     # Feature cards
│   ├── RagPipeline.tsx  # RAG system explanation
│   ├── PersonaShowcase.tsx  # AI persona cards
│   ├── CallToAction.tsx # CTA section
│   └── Footer.tsx       # Footer
├── lib/
│   ├── translations.ts  # Multi-language content
│   └── LanguageContext.tsx  # Language state management
└── data/
    └── mantras.ts       # Mantra knowledge base
```

## 🧠 RAG System Architecture

The RAG (Retrieval-Augmented Generation) system is designed with the following pipeline:

1. **Sacred Knowledge Ingestion**: Digitize Vedas, Upanishads, and trusted scriptures
2. **Vector Embeddings**: High-fidelity embeddings for mantra semantics and phonetics
3. **Retrieval-Augmented Generation**: Context-aware responses in multiple languages
4. **Persona Aligned Guidance**: Guru personas fine-tune responses for each seeker

### Expanding the Knowledge Base

To add more mantras or spiritual content:

1. Edit `src/data/mantras.ts` and add new entries following the `Mantra` interface
2. Each mantra should include:
   - Sanskrit text (Devanagari)
   - Transliteration
   - Meanings in all supported languages
   - Benefits, usage instructions, deity, and category

```typescript
{
  id: 'unique-id',
  title: 'Mantra Name',
  sanskrit: 'संस्कृत',
  transliteration: 'Transliteration',
  meaning: {
    en: 'English meaning',
    hi: 'हिंदी अर्थ',
    kn: 'ಕನ್ನಡ ಅರ್ಥ'
  },
  benefits: [...],
  usage: '...',
  deity: '...',
  category: '...'
}
```

### Future RAG Enhancements

- Integrate vector database (Pinecone, Weaviate, or Qdrant)
- Connect to LLM APIs (OpenAI, Anthropic, or local models)
- Add embeddings generation for semantic search
- Implement conversation history and context management
- Create API routes for chat functionality

## 🌐 Supported Languages

- **English**: Full support
- **हिंदी (Hindi)**: Full support with Devanagari script
- **ಕನ್ನಡ (Kannada)**: Full support with Kannada script

## 🎨 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Unicode emoji and gradients

## 📝 License

MIT

## 🙏 Acknowledgments

Built with ancient wisdom and modern technology.