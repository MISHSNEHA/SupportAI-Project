# AI-Only Startup Script - Simple Version
# Pure AI Customer Support - No Database Dependencies

Write-Host "Starting AI-Only Customer Support Chatbot..." -ForegroundColor Green
Write-Host "Location: S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox" -ForegroundColor Cyan
Write-Host ""

# Set working directory
Set-Location "S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox"

# Check if Gemini API key exists
if (Get-Content ".env" | Select-String "GEMINI_API_KEY=AIza") {
    Write-Host "Gemini API key found" -ForegroundColor Green
} else {
    Write-Host "Gemini API key not configured" -ForegroundColor Yellow
}

# Check if OpenAI API key exists
if (Get-Content ".env" | Select-String "OPENAI_API_KEY=sk-") {
    Write-Host "OpenAI API key found" -ForegroundColor Green
} else {
    Write-Host "OpenAI API key not configured" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Mode: Pure AI - No Database Dependencies" -ForegroundColor Magenta
Write-Host ""

# Start backend server
Write-Host "Starting AI-Only Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox'; Write-Host 'AI-Only Backend Starting...' -ForegroundColor Green; npm start"

# Wait for backend
Start-Sleep -Seconds 4

# Start frontend server
Write-Host "Starting Frontend Server..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'S:\VS Code\AI-Customer-Support-Bot\ai-customer-support-chatbox\frontend'; Write-Host 'Frontend Server Starting...' -ForegroundColor Blue; npm run dev"

# Wait
Start-Sleep -Seconds 2

Write-Host ""
Write-Host "AI-Only Chatbot is starting up!" -ForegroundColor Green
Write-Host ""
Write-Host "Access your chatbot at:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "   Backend:  http://localhost:3000" -ForegroundColor White
Write-Host "   Health:   http://localhost:3000/health" -ForegroundColor White
Write-Host ""
Write-Host "Features:" -ForegroundColor Cyan
Write-Host "   Dual AI Support (Gemini + OpenAI)" -ForegroundColor Green
Write-Host "   Automatic Fallback" -ForegroundColor Green
Write-Host "   Real-time AI Responses" -ForegroundColor Green
Write-Host "   No Database Dependencies" -ForegroundColor Green
Write-Host ""
Write-Host "Tip: Wait a few seconds for both servers to fully load" -ForegroundColor Yellow