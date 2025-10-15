const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying AI Customer Support Chatbot Setup...\n');

// Expected directory
const expectedDir = "S:\\VS Code\\AI-Customer-Support-Bot\\ai-customer-support-chatbox";
const currentDir = process.cwd();

console.log('📍 Current Directory:', currentDir);
console.log('📍 Expected Directory:', expectedDir);

if (currentDir === expectedDir) {
    console.log('✅ Directory: Correct location');
} else {
    console.log('❌ Directory: Wrong location');
    console.log('   Please run: cd "S:\\VS Code\\AI-Customer-Support-Bot\\ai-customer-support-chatbox"');
}

// Check essential files
const requiredFiles = [
    'package.json',
    '.env.example',
    'backend/server.js',
    'backend/services/chatService.js',
    'frontend/index.html',
    'frontend/package.json'
];

console.log('\n📋 Checking Required Files:');
let allFilesExist = true;

requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`✅ ${file}`);
    } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

// Check .env file
console.log('\n🔐 Environment Configuration:');
if (fs.existsSync('.env')) {
    console.log('✅ .env file exists');
    
    // Read and check API keys
    const envContent = fs.readFileSync('.env', 'utf-8');
    const hasGroq = envContent.includes('GROQ_API_KEY=') && !envContent.includes('GROQ_API_KEY=your-groq-api-key-here');
    
    if (hasGroq) {
        console.log('✅ Groq API key configured');
    } else {
        console.log('⚠️  Groq API key not configured');
        console.log('   Add GROQ_API_KEY to .env file');
        console.log('   Get your key from: https://console.groq.com/keys');
    }
    
} else {
    console.log('❌ .env file missing');
    console.log('   Run: Copy-Item .env.example .env');
    allFilesExist = false;
}

// Check node_modules
console.log('\n📦 Dependencies:');
if (fs.existsSync('node_modules') && fs.existsSync('frontend/node_modules')) {
    console.log('✅ Backend dependencies installed');
    console.log('✅ Frontend dependencies installed');
} else {
    console.log('❌ Dependencies not installed');
    console.log('   Run: npm install && cd frontend && npm install');
    allFilesExist = false;
}

// Summary
console.log('\n📊 Setup Status:');
if (allFilesExist && currentDir === expectedDir) {
    console.log('🎉 Setup is complete! Ready to run the chatbot.');
    console.log('\n🚀 To start servers:');
    console.log('   Backend: npm start');
    console.log('   Frontend: cd frontend && npm run dev');
    console.log('   OR use: .\\start-servers.ps1');
} else {
    console.log('⚠️  Setup incomplete. Please fix the issues above.');
}

console.log('\n💡 For help, see AI-SETUP-GUIDE.md');