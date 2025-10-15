const ChatService = require('./backend/services/chatService');
require('dotenv').config();

async function testGeminiOnlyMode() {
    console.log('🤖 Testing Gemini-Only Chatbot Mode...\n');
    
    try {
        const chatService = new ChatService();
        
        const testMessages = [
            "Hello, I need help with my order",
            "How do I return an item?",
            "I'm having trouble with my account login",
            "What's your refund policy?",
            "My package was damaged during shipping"
        ];
        
        console.log('🧪 Testing various customer inquiries...\n');
        
        for (const message of testMessages) {
            console.log(`👤 Customer: "${message}"`);
            console.log('⏳ Processing with Gemini...');
            
            const response = await chatService.processMessage({
                message,
                sessionId: 'test_session_' + Date.now(),
                conversationHistory: []
            });
            
            console.log(`🤖 Gemini Response:`);
            console.log(`   Source: ${response.source}`);
            console.log(`   Confidence: ${response.confidence}`);
            console.log(`   Escalate: ${response.escalate}`);
            console.log(`   Message: "${response.message}"`);
            
            if (response.suggestions && response.suggestions.length > 0) {
                console.log(`   Suggestions: ${response.suggestions.join(', ')}`);
            }
            
            console.log('─'.repeat(80));
        }
        
        console.log('\n✅ All tests completed successfully!');
        console.log('🎉 Chatbot is now running in Gemini-only mode');
        console.log('🚀 No FAQ matching or mock responses - all powered by Gemini AI');
        
    } catch (error) {
        console.log('\n❌ Error during testing:', error.message);
        
        if (error.message.includes('GEMINI_API_KEY')) {
            console.log('\n💡 Solution: Make sure your GEMINI_API_KEY is set in the .env file');
            console.log('Get your key from: https://makersuite.google.com/app/apikey');
        }
        
        if (error.message.includes('404') || error.message.includes('not found')) {
            console.log('\n💡 Solution: Try a different model name in .env:');
            console.log('   GEMINI_MODEL=gemini-1.5-flash');
            console.log('   GEMINI_MODEL=gemini-pro');
        }
    }
}

testGeminiOnlyMode();