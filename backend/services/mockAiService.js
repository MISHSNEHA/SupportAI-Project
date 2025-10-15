// Enhanced Mock AI Service for Testing
// Provides intelligent-looking responses without requiring API keys

class MockAIService {
    constructor() {
        this.responses = {
            greeting: [
                "Hello! I'm here to help you with your customer service needs. How can I assist you today?",
                "Hi there! Welcome to our customer support. What can I help you with?",
                "Greetings! I'm your AI customer support assistant. How may I help you today?",
                "Hello! Thank you for contacting us. What questions can I answer for you?"
            ],
            order: [
                "I'd be happy to help you with your order! Could you please provide your order number so I can look up the details for you?",
                "Let me assist you with your order inquiry. If you have your order number handy, I can provide you with real-time tracking information.",
                "I can definitely help track your order! Please share your order number, and I'll get you the most current status update.",
                "I'm here to help with your order. With your order number, I can check the shipping status and estimated delivery date for you."
            ],
            shipping: [
                "For shipping inquiries, I can help you track packages, update delivery addresses, or explain our shipping options. What would you like to know?",
                "I'm happy to assist with shipping questions! Whether it's tracking, delivery estimates, or shipping policies, I'm here to help.",
                "Let me help you with your shipping concern. I can provide tracking information, delivery updates, or answer questions about our shipping process."
            ],
            return: [
                "I can absolutely help you with returns! Our return policy allows returns within 30 days. Do you have your order number or would you like me to explain the return process?",
                "I'm here to make your return process smooth and easy. Could you tell me more about the item you'd like to return?",
                "I'd be glad to assist with your return. Let me walk you through our simple return process or help you initiate a return right now."
            ],
            refund: [
                "I understand you're inquiring about a refund. I can help check the status of your refund or explain our refund policy. What specific information do you need?",
                "Let me help you with your refund inquiry. Refunds typically process within 5-7 business days. Do you have a return number I can look up?",
                "I'm here to assist with your refund question. I can check the status or help ensure your refund is processed correctly."
            ],
            account: [
                "I can help you with account-related questions! Whether it's updating information, password issues, or billing questions, I'm here to assist.",
                "I'm happy to help with your account. What specific account information do you need help with today?",
                "Let me assist you with your account inquiry. I can help with profile updates, billing questions, or account security."
            ],
            technical: [
                "I can help troubleshoot technical issues! Could you describe the problem you're experiencing so I can provide the best solution?",
                "I'm here to help resolve your technical concern. What device or service are you having trouble with?",
                "Let me assist you with that technical issue. Can you provide more details about what's happening?"
            ],
            billing: [
                "I can help you with billing questions! Whether it's about charges, payment methods, or billing cycles, I'm here to assist.",
                "I'm happy to help with your billing inquiry. What specific billing question can I answer for you?",
                "Let me assist you with your billing concern. I can explain charges, update payment information, or help resolve billing issues."
            ],
            general: [
                "I'm here to help! Could you provide more details about what you need assistance with?",
                "I'd be happy to assist you. Can you tell me more about your question or concern?",
                "I'm ready to help you today. What specific information or assistance do you need?",
                "Thank you for reaching out! How can I make your experience better today?"
            ]
        };
        
        this.followUpQuestions = [
            "Is there anything else I can help you with today?",
            "Do you have any other questions I can answer?",
            "Is there additional information you need about this?",
            "Would you like me to help you with anything else?",
            "Can I assist you with any other concerns today?"
        ];
    }

    async processMessage({ message, sessionId, conversationHistory }) {
        // Simulate processing time
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
        
        const response = this.generateSmartResponse(message, conversationHistory);
        
        return {
            message: response.text,
            escalate: response.escalate,
            escalationReason: response.escalationReason,
            confidence: response.confidence,
            suggestions: response.suggestions,
            source: 'Enhanced Mock AI'
        };
    }

    generateSmartResponse(message, conversationHistory) {
        const lowerMessage = message.toLowerCase();
        
        // Determine response category based on keywords
        let category = 'general';
        let confidence = 0.8;
        let escalate = false;
        let escalationReason = null;
        let suggestions = [];

        if (this.containsKeywords(lowerMessage, ['hello', 'hi', 'hey', 'good morning', 'good afternoon'])) {
            category = 'greeting';
            confidence = 0.9;
        } else if (this.containsKeywords(lowerMessage, ['order', 'purchase', 'bought', 'track', 'tracking'])) {
            category = 'order';
            confidence = 0.95;
            suggestions = ['Track order', 'Order status', 'Modify order'];
        } else if (this.containsKeywords(lowerMessage, ['shipping', 'delivery', 'ship', 'package', 'fedex', 'ups'])) {
            category = 'shipping';
            confidence = 0.9;
            suggestions = ['Track package', 'Shipping options', 'Delivery time'];
        } else if (this.containsKeywords(lowerMessage, ['return', 'exchange', 'send back', 'wrong item'])) {
            category = 'return';
            confidence = 0.9;
            suggestions = ['Start return', 'Return policy', 'Exchange item'];
        } else if (this.containsKeywords(lowerMessage, ['refund', 'money back', 'charge back', 'cancel order'])) {
            category = 'refund';
            confidence = 0.9;
            suggestions = ['Refund status', 'Process refund', 'Cancel order'];
        } else if (this.containsKeywords(lowerMessage, ['account', 'login', 'password', 'profile', 'email'])) {
            category = 'account';
            confidence = 0.85;
            suggestions = ['Account settings', 'Reset password', 'Update profile'];
        } else if (this.containsKeywords(lowerMessage, ['technical', 'not working', 'error', 'bug', 'broken', 'issue'])) {
            category = 'technical';
            confidence = 0.8;
            // Technical issues might need escalation
            if (this.containsKeywords(lowerMessage, ['critical', 'urgent', 'broken', 'can\'t access'])) {
                escalate = true;
                escalationReason = 'Complex technical issue may require specialist support';
            }
            suggestions = ['Troubleshoot', 'Technical support', 'Report issue'];
        } else if (this.containsKeywords(lowerMessage, ['bill', 'billing', 'charge', 'payment', 'credit card', 'invoice'])) {
            category = 'billing';
            confidence = 0.9;
            suggestions = ['View billing', 'Payment methods', 'Billing help'];
        }

        // Check for escalation keywords
        if (this.containsKeywords(lowerMessage, ['human', 'agent', 'person', 'manager', 'supervisor', 'speak to someone'])) {
            escalate = true;
            escalationReason = 'Customer requested to speak with a human agent';
        }

        // Get random response from category
        const responses = this.responses[category];
        let responseText = responses[Math.floor(Math.random() * responses.length)];
        
        // Add follow-up question occasionally
        if (Math.random() < 0.3) {
            const followUp = this.followUpQuestions[Math.floor(Math.random() * this.followUpQuestions.length)];
            responseText += ` ${followUp}`;
        }

        // Add personalization based on conversation history
        if (conversationHistory && conversationHistory.length > 0) {
            const lastMessage = conversationHistory[conversationHistory.length - 1];
            if (lastMessage && lastMessage.sender === 'user') {
                responseText = `Thank you for the additional information. ${responseText}`;
            }
        }

        return {
            text: responseText,
            confidence: confidence,
            escalate: escalate,
            escalationReason: escalationReason,
            suggestions: suggestions
        };
    }

    containsKeywords(text, keywords) {
        return keywords.some(keyword => text.includes(keyword));
    }

    async getFAQs() {
        return {
            message: "I'm an enhanced AI assistant ready to help with orders, shipping, returns, technical issues, billing, and more. Just ask me anything!",
            powered_by: "Enhanced Mock AI (Demo Mode)"
        };
    }
}

module.exports = MockAIService;