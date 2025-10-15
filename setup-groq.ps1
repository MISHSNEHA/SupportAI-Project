# Groq AI Setup Script
# Easy setup for ultra-fast AI responses

Write-Host "🚀 Setting up Groq AI for your chatbot..." -ForegroundColor Green
Write-Host ""

# Check if user has API key
Write-Host "📋 Setup Instructions:" -ForegroundColor Cyan
Write-Host "1. Go to: https://console.groq.com/keys" -ForegroundColor White
Write-Host "2. Sign up for FREE account" -ForegroundColor White  
Write-Host "3. Create API key (starts with 'gsk-')" -ForegroundColor White
Write-Host "4. Copy the API key" -ForegroundColor White
Write-Host ""

# Get API key from user
$apiKey = Read-Host "Enter your Groq API key (starts with gsk-)"

if ($apiKey -eq "" -or !$apiKey.StartsWith("gsk-")) {
    Write-Host "❌ Invalid API key format. Groq API keys start with 'gsk-'" -ForegroundColor Red
    Write-Host "Please get your API key from: https://console.groq.com/keys" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ API key looks valid!" -ForegroundColor Green
Write-Host ""

# Update .env file
Write-Host "📝 Updating .env configuration..." -ForegroundColor Yellow

# Read current .env content
$envContent = Get-Content ".env" -Raw

# Replace or add GROQ_API_KEY
if ($envContent -match "# GROQ_API_KEY=") {
    $envContent = $envContent -replace "# GROQ_API_KEY=.*", "GROQ_API_KEY=$apiKey"
} elseif ($envContent -match "GROQ_API_KEY=") {
    $envContent = $envContent -replace "GROQ_API_KEY=.*", "GROQ_API_KEY=$apiKey"  
} else {
    $envContent += "`nGROQ_API_KEY=$apiKey"
}

# Ensure AI_PROVIDER is set to groq
$envContent = $envContent -replace "AI_PROVIDER=.*", "AI_PROVIDER=groq"

# Write back to .env
Set-Content ".env" $envContent

Write-Host "✅ Configuration updated!" -ForegroundColor Green
Write-Host ""

# Test the setup
Write-Host "🧪 Testing Groq AI integration..." -ForegroundColor Yellow
Write-Host ""

try {
    $testResult = node test-dual-ai.js
    Write-Host $testResult
    
    if ($testResult -like "*Response generated using Groq*") {
        Write-Host ""
        Write-Host "🎉 SUCCESS! Groq AI is working!" -ForegroundColor Green
        Write-Host "⚡ Your chatbot now has ultra-fast AI responses!" -ForegroundColor Green
    } else {
        Write-Host ""
        Write-Host "⚠️  Test completed, check results above" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Test failed: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "🚀 Starting your AI-powered chatbot..." -ForegroundColor Green
Write-Host ""

# Start the servers
Write-Host "Starting backend server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox'; Write-Host '🤖 Groq-Powered Backend Starting...' -ForegroundColor Green; npm start"

Start-Sleep -Seconds 3

Write-Host "Starting frontend server..." -ForegroundColor Cyan  
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox\frontend'; Write-Host '🎨 Frontend Server Starting...' -ForegroundColor Blue; npm run dev"

Start-Sleep -Seconds 2

Write-Host ""
Write-Host "🎊 Your Groq-powered chatbot is ready!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Access your chatbot at:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "⚡ Features:" -ForegroundColor Cyan
Write-Host "   Ultra-fast AI responses (under 1 second)" -ForegroundColor Green
Write-Host "   Intelligent customer support" -ForegroundColor Green
Write-Host "   7000 free requests per day" -ForegroundColor Green
Write-Host "   Automatic fallback if needed" -ForegroundColor Green
Write-Host ""
Write-Host "🎯 Test with messages like:" -ForegroundColor Yellow
Write-Host "   'Hi, I need help with my order'" -ForegroundColor White
Write-Host "   'Can you track my package?'" -ForegroundColor White
Write-Host "   'I want to return an item'" -ForegroundColor White