const ChatService = require('./backend/services/chatService');
require('dotenv').config();

async function quickTest() {
    console.log('🤖 Quick Gemini Test...\n');
    
    try {
        const chatService = new ChatService();
        
        const response = await chatService.processMessage({
            message: "Hello, I need help with my order",
            sessionId: 'test_123',
            conversationHistory: []
        });
        
        console.log('✅ SUCCESS!');
        console.log(`Source: ${response.source}`);
        console.log(`Message: "${response.message}"`);
        console.log('\n🎉 Gemini-only mode is working!');
        
    } catch (error) {
        console.log('❌ Error:', error.message);
        console.log('\n💡 Try these model names:');
        console.log('- gemini-pro');
        console.log('- gemini-1.0-pro');
        console.log('- text-bison-001');
    }
}

quickTest();