require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testDifferentModels() {
    console.log('🔍 Testing different Gemini model names...\n');
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    
    const modelsToTry = [
        'gemini-pro',
        'gemini-1.5-pro',
        'gemini-1.5-flash',
        'models/gemini-pro',
        'models/gemini-1.5-pro',
        'models/gemini-1.5-flash'
    ];
    
    for (const modelName of modelsToTry) {
        console.log(`Testing model: ${modelName}`);
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent('Hello');
            console.log(`✅ SUCCESS: ${modelName} works!`);
            const response = await result.response;
            console.log(`Response: ${response.text()}\n`);
            break; // Found a working model
        } catch (error) {
            console.log(`❌ FAILED: ${modelName} - ${error.message}\n`);
        }
    }
    
    console.log('\nIf none of the models work, this indicates:');
    console.log('1. Your API key may not have access to Gemini models');
    console.log('2. Your region may not support Gemini API');
    console.log('3. You may need to enable the Generative Language API');
    console.log('4. Billing may need to be set up');
}

testDifferentModels();
