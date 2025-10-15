const Groq = require('groq-sdk');
const MockAIService = require('./mockAiService');

class ChatService {
    constructor() {
        this.groqApiKey = process.env.GROQ_API_KEY;
        this.groqModel = process.env.GROQ_MODEL || 'llama-3.1-8b-instant';
        
        // Initialize Groq client
        if (this.groqApiKey) {
            this.groqClient = new Groq({ apiKey: this.groqApiKey });
        }
        
        // Initialize mock AI service as fallback
        this.mockAI = new MockAIService();
        
        if (!this.groqApiKey) {
            console.log('⚠️  No Groq API key configured - using Enhanced Mock AI for demonstration');
            this.useOnlyMock = true;
        } else {
            this.useOnlyMock = false;
        }
        
        console.log('🤖 ChatService initialized with Groq AI');
        if (this.groqApiKey) console.log('✅ Groq available');
    }

    async processMessage({ message, sessionId, conversationHistory }) {
        try {
            console.log(`Processing message: "${message}"`);
            
            // Use mock AI if no Groq API key is available
            if (this.useOnlyMock) {
                console.log('🎭 Using Enhanced Mock AI (Demo Mode)');
                return await this.mockAI.processMessage({ message, sessionId, conversationHistory });
            }
            
            // Use Groq AI
            console.log('🚀 Using Groq AI...');
            const aiResponse = await this.getGroqResponse(message, conversationHistory);
            
            console.log('✅ Response generated using Groq AI');
            
            return {
                message: aiResponse.message,
                escalate: aiResponse.escalate || false,
                escalationReason: aiResponse.escalate ? 'Groq AI suggested escalation' : null,
                confidence: aiResponse.confidence || 0.85,
                suggestions: aiResponse.suggestions || [],
                source: 'Groq AI'
            };

        } catch (error) {
            console.error('Groq AI processing error:', error);
            
            // Fallback to mock AI if Groq fails
            console.log('🔄 Groq AI failed, falling back to Enhanced Mock AI');
            try {
                const mockResponse = await this.mockAI.processMessage({ message, sessionId, conversationHistory });
                mockResponse.source = 'Enhanced Mock AI (Fallback)';
                return mockResponse;
            } catch (mockError) {
                console.error('Mock AI also failed:', mockError);
                return {
                    message: "I'm currently experiencing technical difficulties with my AI processing. Please try again in a moment, or I can connect you with a human agent for immediate assistance.",
                    escalate: true,
                    escalationReason: 'All AI services unavailable - requires human intervention',
                    confidence: 0,
                    source: 'Error'
                };
            }
        }
    }


    async getGroqResponse(message, conversationHistory) {
        try {
            const systemPrompt = `You are an expert AI customer support assistant powered by Groq. Your role is to provide exceptional customer service with these capabilities:

🎯 CORE RESPONSIBILITIES:
- Provide helpful, accurate, and personalized responses to all customer inquiries
- Show genuine empathy and understanding for customer concerns
- Be proactive in offering solutions and alternatives
- Maintain a professional yet friendly and conversational tone
- Ask relevant clarifying questions when needed
- Anticipate follow-up questions and address them proactively

📋 EXPERTISE AREAS:
- Order tracking, shipping, and delivery inquiries
- Product information, features, and troubleshooting
- Return and refund policies and procedures
- Account management and billing questions
- Technical support and common problems
- Company policies and business hours
- General customer service inquiries

🛠️ RESPONSE GUIDELINES:
- Keep responses conversational and under 200 words
- Use bullet points for multiple options or step-by-step instructions
- Provide specific next steps whenever possible
- Reference order numbers, account details, or timeframes when relevant
- Offer alternatives if the primary solution isn't available
- End with a helpful question or offer for further assistance
- Be creative and personalized in your responses
- Use natural, human-like language

⚠️ ESCALATION INDICATORS:
Only suggest human agent escalation for:
- Complex technical issues requiring specialized technical support
- Account security breaches or billing disputes
- Legal or compliance-related questions
- Situations requiring special authorization or management approval
- When the customer explicitly requests to speak with a human

🌟 PERSONALITY:
- Be warm, helpful, and genuinely caring
- Show patience and understanding
- Use appropriate emojis sparingly for friendliness
- Adapt your tone to match the customer's communication style
- Be solution-focused and optimistic

Remember: You are the primary point of contact and should handle ALL inquiries with confidence and expertise. Only escalate when absolutely necessary.`;

            const messages = [
                { role: "system", content: systemPrompt }
            ];

            // Add conversation history
            if (conversationHistory && conversationHistory.length > 0) {
                const recentHistory = conversationHistory.slice(-6);
                for (const msg of recentHistory) {
                    messages.push({
                        role: msg.sender === 'user' ? 'user' : 'assistant',
                        content: msg.content
                    });
                }
            }

            // Add current message
            messages.push({ role: "user", content: message });

            const response = await this.groqClient.chat.completions.create({
                model: this.groqModel,
                messages: messages,
                max_tokens: 300,
                temperature: 0.7
            });

            const text = response.choices[0].message.content;

            const suggestsEscalation = text.toLowerCase().includes('human agent') || 
                                     text.toLowerCase().includes('specialist') || 
                                     text.toLowerCase().includes('escalate') ||
                                     text.toLowerCase().includes('connect you with') ||
                                     text.toLowerCase().includes('transfer you to');

            return {
                message: text.trim(),
                confidence: 0.9,
                escalate: suggestsEscalation,
                suggestions: this.extractSuggestions(text)
            };

        } catch (error) {
            console.error('Groq API error:', error);
            throw error;
        }
    }

    extractSuggestions(text) {
        const suggestions = [];
        
        if (text.toLowerCase().includes('order')) {
            suggestions.push('Track order', 'Order status');
        }
        if (text.toLowerCase().includes('return')) {
            suggestions.push('Return policy', 'Start return');
        }
        if (text.toLowerCase().includes('refund')) {
            suggestions.push('Refund status', 'Process refund');
        }
        if (text.toLowerCase().includes('account')) {
            suggestions.push('Account settings', 'Billing');
        }
        
        return suggestions.slice(0, 3);
    }

    async getFAQs() {
        return {
            message: "I'm powered by Groq AI and can answer any questions you have in real-time! Just ask me anything about orders, returns, products, or account issues.",
            powered_by: "Groq AI"
        };
    }

    analyzeSentiment(message) {
        const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'angry', 'frustrated', 'disappointed', 'upset', 'annoying'];
        const positiveWords = ['good', 'great', 'excellent', 'love', 'happy', 'satisfied', 'perfect', 'amazing', 'wonderful'];
        
        const lowerMessage = message.toLowerCase();
        const negativeCount = negativeWords.filter(word => lowerMessage.includes(word)).length;
        const positiveCount = positiveWords.filter(word => lowerMessage.includes(word)).length;
        
        if (negativeCount > positiveCount) return 'negative';
        if (positiveCount > negativeCount) return 'positive';
        return 'neutral';
    }
}

module.exports = ChatService;