const axios = require('axios');

async function testAIEndpoint() {
    console.log('🧪 Testing AI-Only API Endpoint...\n');
    
    const testMessage = {
        message: "Hello, I need help with my order",
        sessionId: "test-session-123",
        conversationHistory: []
    };
    
    try {
        console.log('📤 Sending test message to AI endpoint...');
        console.log(`Message: "${testMessage.message}"`);
        
        const response = await axios.post('http://localhost:3000/api/chat', testMessage, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 30000
        });
        
        if (response.data.success) {
            console.log('\n✅ SUCCESS! AI endpoint is working');
            console.log(`Source: ${response.data.data.source}`);
            console.log(`Message: "${response.data.data.message}"`);
            console.log(`Confidence: ${response.data.data.confidence}`);
            console.log(`Escalate: ${response.data.data.escalate ? 'Yes' : 'No'}`);
            
            if (response.data.data.suggestions && response.data.data.suggestions.length > 0) {
                console.log(`Suggestions: ${response.data.data.suggestions.join(', ')}`);
            }
            
        } else {
            console.log('❌ API returned error:', response.data);
        }
        
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.log('❌ ERROR: Cannot connect to server');
            console.log('💡 Make sure the server is running: npm start');
        } else if (error.response) {
            console.log('❌ API Error:', error.response.status, error.response.data);
        } else {
            console.log('❌ Network Error:', error.message);
        }
    }
}

// Test health endpoint too
async function testHealthEndpoint() {
    try {
        console.log('\n🔍 Testing health endpoint...');
        const response = await axios.get('http://localhost:3000/health');
        console.log('✅ Health check passed');
        console.log(`Service: ${response.data.service}`);
        console.log(`Status: ${response.data.status}`);
        console.log(`Providers: Gemini=${response.data.providers.gemini}, OpenAI=${response.data.providers.openai}`);
    } catch (error) {
        console.log('❌ Health check failed:', error.message);
    }
}

async function runTests() {
    await testHealthEndpoint();
    await testAIEndpoint();
    console.log('\n🎉 API tests completed!');
}

runTests();