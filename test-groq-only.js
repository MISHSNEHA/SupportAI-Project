require('dotenv').config();
const ChatService = require('./backend/services/chatService');

async function testGroqOnly() {
    console.log('⚡ Testing Groq AI Integration...\n');
    
    try {
        console.log('🔧 Configuration Check:');
        console.log(`Groq API Key: ${process.env.GROQ_API_KEY ? '✅ Configured' : '❌ Missing'}`);
        console.log(`Groq Model: ${process.env.GROQ_MODEL || 'llama3-8b-8192'}`);
        console.log(`AI Provider: ${process.env.AI_PROVIDER || 'groq'}`);
        console.log('');
        
        if (!process.env.GROQ_API_KEY) {
            console.log('❌ GROQ_API_KEY not found in .env file');
            console.log('💡 Run: .\\setup-groq.ps1 to configure');
            return;
        }
        
        const chatService = new ChatService();
        
        const testMessages = [
            "Hello! I'm testing the AI integration.",
            "Can you help me with customer support?",
            "What services do you offer?"
        ];
        
        console.log('🧪 Running Groq AI Tests...\n');
        
        for (let i = 0; i < testMessages.length; i++) {
            const message = testMessages[i];
            console.log(`📝 Test ${i + 1}: "${message}"`);
            
            const startTime = Date.now();
            
            try {
                const result = await chatService.processMessage({
                    message: message,
                    sessionId: 'groq-test-session',
                    conversationHistory: []
                });
                
                const responseTime = Date.now() - startTime;
                
                console.log(`⚡ Response time: ${responseTime}ms`);
                console.log(`✅ Source: ${result.source}`);
                console.log(`💪 Confidence: ${result.confidence}`);
                console.log(`📤 Response: "${result.message.substring(0, 100)}${result.message.length > 100 ? '...' : ''}"`);
                
                if (result.suggestions && result.suggestions.length > 0) {
                    console.log(`💡 Suggestions: ${result.suggestions.join(', ')}`);
                }
                
                if (result.source.includes('Groq')) {
                    console.log('🎉 SUCCESS: Groq AI is working!');
                } else {
                    console.log('⚠️  Using fallback AI');
                }
                
            } catch (error) {
                console.log(`❌ Failed: ${error.message}`);
            }
            
            console.log('');
        }
        
    } catch (error) {
        console.error('❌ Test setup failed:', error.message);
        console.log('\n💡 Try running: .\\setup-groq.ps1');
    }
}

console.log('⚡ Groq AI Test Suite');
console.log('====================');
testGroqOnly();