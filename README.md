# 🚀 Bru-AI Ultra - Elite AI Dashboard

An elite, production-ready AI chat dashboard with intelligent API rotation, fallback mechanisms, and a beautiful glassmorphic UI.

**SPECIAL THANKS TO INEZA AIME BRUNO**

---

## ✨ Features

- 🎨 **Glassmorphic UI** - Beautiful, modern design with dark/light theme
- 🔄 **Intelligent API Rotation** - Automatic fallback across multiple AI providers
- 💾 **LocalStorage Persistence** - All chats saved locally, no backend needed
- ⚡ **Ultra-Fast Typewriter** - 3000 chars/sec rendering speed
- 🎯 **Multiple AI Providers** - Groq, OpenRouter, OpenAI, Google AI
- 📁 **File Support** - Drag & drop .txt, .js, .py, .json files
- 🎨 **Image Generation** - AI-powered image creation
- 💬 **Smart Memory** - Global user profile across all chats
- 🔍 **Code Highlighting** - Beautiful syntax highlighting with copy buttons
- 📱 **Responsive Design** - Works perfectly on all devices

---

## 🚀 Quick Start

### Option 1: Direct Usage (No Build Step)

1. **Just open `index.html` in your browser!**
   ```bash
   # On Mac
   open index.html
   
   # On Linux
   xdg-open index.html
   
   # On Windows
   start index.html
   ```

⚠️ **Note:** In direct usage mode, API keys are embedded in the HTML file (for testing only). For production, use Vite + Vercel setup below.

---

### Option 2: Local Development with Vite (Recommended)

#### Prerequisites
- Node.js 18+ installed
- npm or yarn

#### Setup Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env.local
   ```

3. **Add your API keys to `.env.local`**
   ```bash
   # Edit .env.local with your actual API keys
   # All keys must have VITE_ prefix!
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   
   App will open at `http://localhost:3000`

5. **Build for production**
   ```bash
   npm run build
   ```
   
   Output will be in `dist/` folder

---

## 🌐 Deploy to Vercel

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Select your GitHub repository
4. Framework Preset: **Vite**
5. Click "Deploy"

### Step 3: Add Environment Variables

In Vercel dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add each variable with **VITE_** prefix:

```
VITE_GROQ_KEY_1 = your_groq_key_1
VITE_GROQ_KEY_2 = your_groq_key_2
VITE_OPENROUTER_KEY_1 = your_openrouter_key_1
VITE_OPENROUTER_KEY_2 = your_openrouter_key_2
VITE_OPENAI_KEY = your_openai_key
VITE_GOOGLE_AI_KEY = your_google_ai_key
VITE_TAVILY_KEY = your_tavily_key
VITE_FIRECRAWL_KEY = your_firecrawl_key
VITE_JSON2VIDEO_KEY = your_json2video_key
VITE_SISIF_KEY = your_sisif_key
```

3. Set environment for: **Production, Preview, Development**
4. Click "Save"
5. Redeploy your app

---

## 🔑 Getting API Keys

### Groq (Primary - Free & Fast)
1. Visit [console.groq.com](https://console.groq.com)
2. Sign up/login
3. Go to API Keys
4. Create new key
5. Add to `.env.local` as `VITE_GROQ_KEY_1`

### OpenRouter (Fallback)
1. Visit [openrouter.ai](https://openrouter.ai)
2. Sign up/login
3. Go to Keys
4. Create API key
5. Add to `.env.local` as `VITE_OPENROUTER_KEY_1`

### OpenAI (Optional)
1. Visit [platform.openai.com](https://platform.openai.com)
2. Sign up/login
3. Go to API Keys
4. Create new key
5. Add to `.env.local` as `VITE_OPENAI_KEY`

### Google AI Studio (Optional)
1. Visit [makersuite.google.com](https://makersuite.google.com)
2. Sign in with Google
3. Get API Key
4. Add to `.env.local` as `VITE_GOOGLE_AI_KEY`

---

## 📁 Project Structure

```
bru-ai-ultra/
├── index.html          # Main application file (complete app in one file!)
├── package.json        # Node.js dependencies
├── vite.config.js      # Vite configuration
├── .env.example        # Example environment variables (commit this)
├── .env.local          # Your actual API keys (DON'T commit this!)
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

---

## 🎯 Features Breakdown

### 1. **Intelligent API Rotation**
- Automatically rotates between API keys on rate limits
- Falls back to different providers if one fails
- Exponential backoff for retry logic
- Supports: Groq → OpenRouter → OpenAI → Google AI

### 2. **Chat System**
- Multiple chat threads
- Auto-generated titles
- Search functionality
- Export to JSON/TXT/MD
- Delete & rename chats

### 3. **Global Memory**
- User profile shared across all chats
- Remembers topics & preferences
- Context-aware conversations

### 4. **File Handling**
- Drag & drop support
- Supported: `.txt`, `.js`, `.py`, `.json`
- Auto-appends to input with filename header

### 5. **Code Display**
- Syntax highlighting via highlight.js
- One-click copy buttons
- Supports 100+ languages

### 6. **Image Generation**
- Detects image requests
- Shows generating state
- Beautiful framed display

---

## ⚙️ Configuration

### Typewriter Speed
Change in `CONFIG` object in `index.html`:
```javascript
TYPEWRITER_SPEED: 3000 // characters per second
```

### API Retry Settings
```javascript
MAX_RETRIES: 3,
BACKOFF_BASE: 1000 // milliseconds
```

### Theme
Toggle in settings or set default in localStorage:
```javascript
theme: 'dark' // or 'light'
```

---

## 🐛 Troubleshooting

### Issue: "API keys not working"
**Solution:** Make sure:
- Keys have `VITE_` prefix in `.env.local`
- You're running `npm run dev` (not opening HTML directly)
- `.env.local` is in root directory

### Issue: "Package.json error"
**Solution:** 
- Save all files as UTF-8 **without BOM**
- In VS Code: File → Save with Encoding → UTF-8

### Issue: "429 Rate Limit"
**Solution:** 
- The app auto-rotates keys
- Add more API keys to increase limit
- Use multiple providers

### Issue: "Environment variables undefined"
**Solution:**
- Restart dev server after changing `.env.local`
- Verify `VITE_` prefix on all variables
- Check vite.config.js has `envPrefix: 'VITE_'`

---

## 📝 License

MIT License - Feel free to use this for any purpose!

---

## 🙏 Credits

**SPECIAL THANKS TO INEZA AIME BRUNO**

Built with:
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Highlight.js](https://highlightjs.org)
- Multiple AI providers

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create feature branch
3. Make your changes
4. Submit pull request

---

## 📞 Support

Having issues? 
- Check the troubleshooting section
- Review Vite documentation
- Open an issue on GitHub

---

**Made with ❤️ by the AI community**

*Crafted with love – SPECIAL THANKS TO INEZA AIME BRUNO*
