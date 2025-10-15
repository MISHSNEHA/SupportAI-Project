# AI Customer Support Chatbot Startup Script
# New location: S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox

Write-Host "🚀 Starting AI Customer Support Chatbot..." -ForegroundColor Green
Write-Host "Working Directory: S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox" -ForegroundColor Cyan
Write-Host ""

# Set working directory
Set-Location "S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox"

# Check if .env file exists
if (!(Test-Path ".env")) {
    Write-Host "⚠️  No .env file found. Creating from template..." -ForegroundColor Yellow
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created .env file. Please add your API keys!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Edit the .env file and add:" -ForegroundColor Cyan
    Write-Host "   OPENAI_API_KEY=sk-your-openai-key-here" -ForegroundColor White
    Write-Host "   OR" -ForegroundColor Yellow
    Write-Host "   GEMINI_API_KEY=your-gemini-key-here" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter after you've added your API keys"
}

# Test AI configuration
Write-Host "🧪 Testing AI configuration..." -ForegroundColor Yellow
node test-dual-ai.js

Write-Host ""
Read-Host "If the test passed, press Enter to start the servers"

# Start backend server in new window
Write-Host "🖥️  Starting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox'; Write-Host '🔧 Backend Server Starting...' -ForegroundColor Green; npm start"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend server in new window  
Write-Host "🌐 Starting Frontend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox\frontend'; Write-Host '🎨 Frontend Server Starting...' -ForegroundColor Blue; npm run dev"

Write-Host ""
Write-Host "🎉 Servers are starting up!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Access your chatbot at:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "💡 Tip: Wait a few seconds for both servers to fully load" -ForegroundColor Yellow