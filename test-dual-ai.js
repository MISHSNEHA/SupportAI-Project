require('dotenv').config();
const ChatService = require('./backend/services/chatService');

async function testChatService() {
    console.log('🧪 Testing Groq AI ChatService...\n');
    
    try {
        const chatService = new ChatService();
        
        const testMessages = [
            "Hello, I need help with my order",
            "Can you help me track my package?",
            "I want to return an item I purchased last week"
        ];
        
        console.log('📋 Configuration:');
        console.log(`Groq Model: ${process.env.GROQ_MODEL || 'llama-3.1-8b-instant'}`);
        console.log(`Groq Available: ${process.env.GROQ_API_KEY ? '✅ Yes' : '❌ No'}`);
        console.log('\n' + '='.repeat(60) + '\n');
        
        for (let i = 0; i < testMessages.length; i++) {
            const message = testMessages[i];
            console.log(`📝 Test ${i + 1}: "${message}"`);
            
            try {
                const result = await chatService.processMessage({
                    message: message,
                    sessionId: 'test-session',
                    conversationHistory: []
                });
                
                console.log(`✅ SUCCESS!`);
                console.log(`Source: ${result.source}`);
                console.log(`Confidence: ${result.confidence}`);
                console.log(`Escalate: ${result.escalate ? 'Yes' : 'No'}`);
                console.log(`Message: "${result.message.substring(0, 100)}${result.message.length > 100 ? '...' : ''}"`);
                if (result.suggestions && result.suggestions.length > 0) {
                    console.log(`Suggestions: ${result.suggestions.join(', ')}`);
                }
                
            } catch (error) {
                console.log(`❌ FAILED: ${error.message}`);
            }
            
            console.log('\n' + '-'.repeat(40) + '\n');
        }
        
        console.log('🎉 Groq AI ChatService test completed!');
        
    } catch (error) {
        console.error('❌ ChatService initialization failed:', error.message);
        console.log('\n💡 To fix this:');
        console.log('1. Navigate to: S:\\VS Code\\AI-Customer-Support-Bot\\ai-customer-support-chatbox');
        console.log('2. Add GROQ_API_KEY to your .env file');
        console.log('3. Get your key from: https://console.groq.com/keys');
        console.log('\nExample .env content:');
        console.log('GROQ_API_KEY=gsk_your-groq-api-key-here');
        console.log('GROQ_MODEL=llama-3.1-8b-instant');
    }
}

testChatService();