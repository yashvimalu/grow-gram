import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Send, X, Bot, User, TrendingUp, Leaf, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  suggestions?: string[];
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Add welcome message
      addBotMessage(
        "Hi! I'm your Green Finance Assistant 🌱 I can help you with investment options, market trends, and sustainable finance questions. What would you like to know?",
        [
          "What are the best green investments right now?",
          "How do green credits work?",
          "Show me current market trends",
          "What's my investment risk tolerance?"
        ]
      );
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBotMessage = (text: string, suggestions?: string[]) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isUser: false,
      timestamp: new Date(),
      suggestions
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const generateAIResponse = (userMessage: string): { response: string; suggestions?: string[] } => {
    const lowerMessage = userMessage.toLowerCase();

    // Investment-related questions
    if (lowerMessage.includes('investment') || lowerMessage.includes('invest')) {
      if (lowerMessage.includes('green') || lowerMessage.includes('sustainable')) {
        return {
          response: "Great choice! Green investments are performing exceptionally well. Based on current market data:\n\n🌱 **Top Green Investment Options:**\n• Solar Energy ETFs - 12.3% YTD return\n• Clean Technology Funds - 15.7% growth\n• ESG Bond Portfolios - 8.9% stable returns\n• Carbon Credit Futures - 22.1% potential\n\nWould you like personalized recommendations based on your risk profile?",
          suggestions: [
            "Show me low-risk green investments",
            "What about high-growth clean energy stocks?",
            "How do I start investing in green bonds?"
          ]
        };
      }
      if (lowerMessage.includes('risk') || lowerMessage.includes('profile')) {
        return {
          response: "Let me help you understand investment risk profiles:\n\n🛡️ **Low Risk (Conservative):**\n• Green bonds, stable returns 4-6%\n• Established renewable energy companies\n• ESG-focused index funds\n\n⚖️ **Medium Risk (Balanced):**\n• Clean technology growth funds\n• Mixed renewable energy portfolio\n• Sustainable infrastructure investments\n\n🚀 **High Risk (Aggressive):**\n• Emerging climate tech startups\n• Carbon capture innovations\n• Next-gen battery technology\n\nWhat's your investment timeline and risk comfort level?",
          suggestions: [
            "I prefer low-risk investments",
            "Show me medium-risk options",
            "I'm interested in high-growth opportunities"
          ]
        };
      }
      return {
        response: "I can help you explore various investment opportunities! Our platform offers:\n\n💡 **Investment Features:**\n• AI-powered portfolio recommendations\n• Real-time green credit tracking\n• Sustainable vendor partnerships\n• Market trend analysis\n\nCurrently showing strong performance in clean energy (+18%) and sustainable agriculture (+14%). What type of investments interest you most?",
        suggestions: [
          "Tell me about green investments",
          "What's my risk tolerance?",
          "Show current market performance"
        ]
      };
    }

    // Market trends
    if (lowerMessage.includes('market') || lowerMessage.includes('trend')) {
      return {
        response: "📈 **Latest Market Insights (Updated Today):**\n\n🔥 **Hot Sectors:**\n• Clean Energy: +18.2% (3-month)\n• Electric Vehicles: +22.5% (YTD)\n• Carbon Trading: +31.7% (6-month)\n• Green Construction: +12.8% (quarterly)\n\n📊 **Market Outlook:**\n• ESG investments outperforming traditional markets\n• Government incentives driving renewable adoption\n• Growing demand for sustainable solutions\n\n⚠️ **Watch Points:**\n• Interest rate impacts on green bonds\n• Supply chain challenges in solar sector\n\nWant deeper analysis on any specific sector?",
        suggestions: [
          "Tell me more about clean energy trends",
          "What's driving carbon trading growth?",
          "Show me ESG investment performance"
        ]
      };
    }

    // Green credits
    if (lowerMessage.includes('green credit') || lowerMessage.includes('credit')) {
      return {
        response: "🌿 **Green Credits Explained:**\n\nGreen credits are earned through sustainable transactions and can be:\n• **Earned:** 10-15% of transaction value with verified vendors\n• **Traded:** Exchange with other users or invest\n• **Multiplied:** Higher vendor sustainability scores = more credits\n• **Invested:** Use credits to fund green projects\n\n💰 **Current Rates:**\n• Solar installations: 25 credits per $100\n• Electric vehicle purchases: 30 credits per $100\n• Sustainable food: 12 credits per $100\n\nYour current balance can unlock premium investment opportunities!",
        suggestions: [
          "How do I earn more green credits?",
          "What can I do with my credits?",
          "Show me high-credit vendors"
        ]
      };
    }

    // Portfolio questions
    if (lowerMessage.includes('portfolio') || lowerMessage.includes('performance')) {
      return {
        response: "📊 **Portfolio Analysis:**\n\nBased on current market conditions, here's what I'm seeing:\n\n✅ **Strong Performers:**\n• Green technology funds leading with +16.3%\n• Renewable energy infrastructure stable at +8.7%\n• ESG bonds providing steady 5.2% returns\n\n🎯 **Optimization Tips:**\n• Diversify across 3-4 green sectors\n• Rebalance quarterly for optimal growth\n• Consider adding carbon credit exposure\n\nWould you like me to analyze your specific holdings or suggest improvements?",
        suggestions: [
          "Analyze my current investments",
          "Suggest portfolio improvements",
          "Show me rebalancing options"
        ]
      };
    }

    // Financial advice
    if (lowerMessage.includes('advice') || lowerMessage.includes('recommend') || lowerMessage.includes('should i')) {
      return {
        response: "💡 **Personalized Recommendations:**\n\nBased on current market conditions and your profile:\n\n1️⃣ **Immediate Opportunities:**\n• Clean energy sector showing 18% growth momentum\n• ESG bonds offering stable 6-8% returns\n• Carbon credit investments gaining traction\n\n2️⃣ **Strategic Moves:**\n• Increase green tech allocation by 10-15%\n• Consider international sustainable funds\n• Add climate adaptation infrastructure\n\n3️⃣ **Risk Management:**\n• Maintain 20% in stable ESG bonds\n• Diversify across renewable energy types\n• Set stop-losses on high-growth positions\n\nWhat's your investment timeline and primary goals?",
        suggestions: [
          "I want steady income",
          "Looking for high growth",
          "Help me reduce risk"
        ]
      };
    }

    // General/greeting
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('help')) {
      return {
        response: "Hello! 👋 I'm here to help with all your green finance questions. I can assist with:\n\n🎯 **Investment Guidance:**\n• Portfolio recommendations\n• Risk assessment\n• Market analysis\n\n📈 **Market Intelligence:**\n• Current trends\n• Sector performance\n• Economic indicators\n\n🌱 **Green Finance:**\n• Sustainable investing\n• ESG strategies\n• Green credit optimization\n\nWhat would you like to explore today?",
        suggestions: [
          "Show me investment options",
          "What are current market trends?",
          "How do green credits work?",
          "Help me analyze my portfolio"
        ]
      };
    }

    // Default response
    return {
      response: "I understand you're asking about financial matters. Let me help! I specialize in:\n\n• 🌱 Green and sustainable investments\n• 📈 Market trends and analysis\n• 💰 Portfolio optimization\n• 🔄 Green credit strategies\n\nCould you be more specific about what aspect of investing or finance you'd like to discuss? I'm here to provide personalized guidance!",
      suggestions: [
        "Tell me about green investments",
        "Show current market trends",
        "Help with portfolio planning",
        "Explain green credits"
      ]
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    addUserMessage(userMessage);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const { response, suggestions } = generateAIResponse(userMessage);
      addBotMessage(response, suggestions);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    handleSendMessage();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 bg-primary hover:bg-primary/90"
          size="lg"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="sr-only">Open chat</span>
        </Button>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-xl z-50 flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 bg-primary text-white rounded-t-lg">
            <CardTitle className="flex items-center space-x-2">
              <div className="bg-white/20 rounded-full p-1">
                <Bot className="h-4 w-4" />
              </div>
              <span className="text-sm">Green Finance AI</span>
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={cn("flex", message.isUser ? "justify-end" : "justify-start")}>
                  <div className={cn(
                    "flex items-start space-x-2 max-w-[80%]",
                    message.isUser ? "flex-row-reverse space-x-reverse" : ""
                  )}>
                    <div className={cn(
                      "rounded-full p-1.5 flex-shrink-0",
                      message.isUser ? "bg-primary" : "bg-muted"
                    )}>
                      {message.isUser ? (
                        <User className="h-3 w-3 text-white" />
                      ) : (
                        <Bot className="h-3 w-3 text-muted-foreground" />
                      )}
                    </div>
                    <div className={cn(
                      "rounded-lg px-3 py-2 text-sm",
                      message.isUser 
                        ? "bg-primary text-white" 
                        : "bg-muted text-foreground"
                    )}>
                      <div className="whitespace-pre-wrap">{message.text}</div>
                      {message.suggestions && (
                        <div className="mt-2 space-y-1">
                          {message.suggestions.map((suggestion, index) => (
                            <button
                              key={index}
                              onClick={() => handleSuggestionClick(suggestion)}
                              className="block w-full text-left px-2 py-1 text-xs bg-white/20 hover:bg-white/30 rounded border border-white/30 transition-colors"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="bg-muted rounded-full p-1.5">
                      <Bot className="h-3 w-3 text-muted-foreground" />
                    </div>
                    <div className="bg-muted rounded-lg px-3 py-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t p-3">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about investments, market trends..."
                  className="flex-1"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  size="sm"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
