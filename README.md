# 🤖 SupportAI - Intelligent Customer Support Platform

**Location**: `S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox`

A comprehensive AI-powered customer support platform featuring a professional landing page, advanced chatbot interface, and lightning-fast responses powered by **Groq AI**. Built for modern businesses seeking exceptional customer service automation.

## ✨ Key Features

### 🌐 **Professional Website**
- ✨ **Modern Landing Page**: Beautiful, responsive design with hero sections, features, and pricing
- 📊 **Interactive Demo**: Live chat preview with typing animations
- 🗺️ **Multi-Page Navigation**: Landing page, about page, and chat widget
- 🎨 **Professional Branding**: SupportAI brand identity with consistent styling

### 🤖 **Advanced AI Chatbot**
- ⚡ **Groq AI Powered**: Lightning-fast responses (&lt;200ms) with cutting-edge technology
- 💬 **Contextual Conversations**: Maintains conversation history and context
- 🎯 **Smart Understanding**: Natural language processing for accurate responses
- 🔄 **Intelligent Fallback**: Enhanced mock AI when service is unavailable

### 🎨 **Modern UI/UX**
- 🚀 **Enhanced Interface**: Completely redesigned chat widget with animations
- 📱 **Fully Responsive**: Perfect on desktop, tablet, and mobile devices
- 🌌 **Accessibility**: Focus management and reduced motion support
- 🌙 **Dark Mode Ready**: Automatic dark mode detection and support

### 🛡️ **Enterprise Features**
- 🔒 **Security**: Rate limiting, input validation, and CORS protection
- 📊 **Analytics Ready**: Built-in performance monitoring
- ⚙️ **No Database**: Pure AI responses with no external dependencies
- 🚀 **High Performance**: Optimized for speed and scalability

## 🏗️ Project Structure

```
S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox\
├── backend/                    # Server-side API
│   ├── server.js              # Express server
│   ├── services/              # Business logic
│   │   └── chatService.js     # Dual-AI chat processing
│   └── middleware/            # Request validation
├── frontend/                  # Client-side interface
│   ├── index.html            # Chat interface
│   ├── script.js             # Frontend logic
│   └── styles.css            # Modern styling
├── .env                      # Environment configuration
├── .env.example              # Configuration template
├── package.json              # Dependencies
├── start-servers.ps1         # Automated startup script
├── verify-setup.js           # Setup verification
├── test-dual-ai.js           # AI testing utility
└── AI-SETUP-GUIDE.md         # Comprehensive setup guide
```

## 🚀 Quick Start

### Method 1: Automated Setup (Recommended)

```powershell
# Navigate to the project directory
cd "S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox"

# Run automated setup script
.\start-servers.ps1
```

### Method 2: Manual Setup

1. **Navigate to project directory**
   ```powershell
   cd "S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox"
   ```

2. **Install dependencies** (if not already done)
   ```powershell
   npm install
   cd frontend
   npm install
   cd ..
   ```

3. **Configure environment**
   ```powershell
   # Copy environment template
   Copy-Item .env.example .env
   
   # Edit .env and add your API key
   notepad .env
   ```

4. **Start servers**
   ```powershell
   # Terminal 1: Backend
   npm start
   
   # Terminal 2: Frontend
   cd frontend
   npm run dev
   ```

5. **Access chatbot**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3000

## 🔧 AI Configuration

Add at least one API key to your `.env` file:

```env
# Preferred AI provider ('openai' or 'gemini')
AI_PROVIDER=openai

# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-key-here
OPENAI_MODEL=gpt-3.5-turbo

# Google Gemini Configuration (fallback)
GEMINI_API_KEY=your-gemini-key-here
GEMINI_MODEL=gemini-pro
```

### Getting API Keys

**OpenAI (Recommended)**:
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Add to `.env` as `OPENAI_API_KEY=sk-your-key-here`

**Google Gemini**:
1. Go to https://makersuite.google.com/app/apikey
2. Generate a new API key
3. Add to `.env` as `GEMINI_API_KEY=your-key-here`

## 🧪 Testing & Verification

```powershell
# Verify setup
node verify-setup.js

# Test AI configuration
node test-dual-ai.js
```

## 🛠️ Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Backend | `npm start` | Start Express server |
| Frontend | `cd frontend && npm run dev` | Start Vite dev server |
| Auto Setup | `.\start-servers.ps1` | Automated startup script |
| Verify | `node verify-setup.js` | Check setup status |
| Test AI | `node test-dual-ai.js` | Test AI integration |

## 📡 API Features

- **Dual AI Processing**: Tries primary AI, falls back to secondary
- **Context Awareness**: Maintains conversation history
- **Smart Escalation**: AI detects when human help is needed
- **Error Handling**: Graceful failures with helpful messages
- **Rate Limiting**: Prevents spam and abuse

## 🔒 Security Features

- ✅ Input validation and sanitization
- ✅ Rate limiting (prevents spam)
- ✅ CORS protection
- ✅ Environment variable security
- ✅ API key protection

## 📚 Documentation

- `AI-SETUP-GUIDE.md` - Comprehensive setup instructions
- `verify-setup.js` - Automated setup verification
- `test-dual-ai.js` - AI functionality testing

## 🆘 Troubleshooting

### Common Issues

1. **"Either GEMINI_API_KEY or OPENAI_API_KEY is required"**
   - Add at least one API key to your `.env` file

2. **Server won't start**
   - Run `node verify-setup.js` to check configuration
   - Ensure you're in the correct directory

3. **AI responses not working**
   - Run `node test-dual-ai.js` to test AI configuration
   - Verify API keys are valid and have credits

4. **Frontend not loading**
   - Check that both servers are running
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3000

### Getting Help

1. Run verification script: `node verify-setup.js`
2. Check AI setup: `node test-dual-ai.js`
3. Review `AI-SETUP-GUIDE.md` for detailed instructions

## 🎉 Success!

When everything is working, you'll see:
- ✅ Both servers running
- ✅ AI responses working
- ✅ Beautiful chat interface
- ✅ Automatic fallback between AI providers

Your AI Customer Support Chatbot is ready to provide intelligent customer service! 🚀