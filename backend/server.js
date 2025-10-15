const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const ChatService = require('./services/chatService');
const { validateChatRequest } = require('./middleware/validation');

const app = express();
const PORT = process.env.PORT || 3000;
const chatService = new ChatService();

// Security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: {
        error: 'Too many requests from this IP, please try again later.'
    }
});
app.use('/api', limiter);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// Landing page route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/landing.html'));
});

// Chat widget route  
app.get('/chat', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// About page route
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/about.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        service: 'AI Customer Support (Groq AI)',
        providers: {
            groq: !!process.env.GROQ_API_KEY
        }
    });
});

// Main chat endpoint - AI ONLY
app.post('/api/chat', validateChatRequest, async (req, res) => {
    try {
        const { message, sessionId, conversationHistory } = req.body;
        
        console.log(`[${new Date().toISOString()}] AI Chat request from session: ${sessionId}`);
        console.log(`Message: "${message}"`);
        
        // Pure AI processing - no database storage
        const response = await chatService.processMessage({
            message,
            sessionId,
            conversationHistory: conversationHistory || []
        });
        
        console.log(`✅ AI Response generated: ${response.source}`);
        
        res.json({
            success: true,
            data: {
                message: response.message,
                escalate: response.escalate || false,
                escalationReason: response.escalationReason || null,
                confidence: response.confidence || null,
                suggestions: response.suggestions || [],
                source: response.source,
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('AI Chat endpoint error:', error);
        res.status(500).json({
            success: false,
            error: 'AI processing failed. Please try again later.',
            code: 'AI_CHAT_ERROR'
        });
    }
});

// FAQ endpoint - AI powered
app.get('/api/faq', async (req, res) => {
    try {
        const faqs = await chatService.getFAQs();
        res.json({
            success: true,
            data: faqs
        });
    } catch (error) {
        console.error('FAQ error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to retrieve AI information',
            code: 'FAQ_ERROR'
        });
    }
});

// Status endpoint 
app.get('/api/status', (req, res) => {
    res.json({
        success: true,
        data: {
            service: 'AI Customer Support',
            mode: 'Pure AI (No Database)',
            providers: {
                groq: {
                    available: !!process.env.GROQ_API_KEY,
                    model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant'
                }
            },
            preferred: 'groq',
            timestamp: new Date().toISOString()
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found',
        code: 'NOT_FOUND'
    });
});

// Start server - NO DATABASE INITIALIZATION
async function startServer() {
    try {
        console.log('🤖 Starting AI Customer Support Server (Groq AI Mode)');
        console.log(`📋 Configuration:`);
        console.log(`   - Groq: ${process.env.GROQ_API_KEY ? '✅ Available' : '❌ Not configured'}`);
        console.log(`   - Model: ${process.env.GROQ_MODEL || 'llama-3.1-8b-instant'}`);
        console.log(`   - Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
        
        app.listen(PORT, () => {
            console.log(`🚀 SupportAI Server running on port ${PORT}`);
            console.log(`🌐 Landing page: http://localhost:${PORT}`);
            console.log(`💬 Chat widget: http://localhost:${PORT}/chat`);
            console.log(`📡 API available at http://localhost:${PORT}/api`);
            console.log(`💚 Health check: http://localhost:${PORT}/health`);
            console.log(`📊 Status: http://localhost:${PORT}/api/status`);
            console.log('');
            console.log('🎯 Mode: Groq AI - Lightning Fast Responses');
            console.log('✨ All responses powered by Groq technology');
        });
        
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n🛑 Shutting down gracefully...');
    console.log('✅ No database connections to close');
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\n🛑 Shutting down gracefully...');
    console.log('✅ No database connections to close');
    process.exit(0);
});

startServer();