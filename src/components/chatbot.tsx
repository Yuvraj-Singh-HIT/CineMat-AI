"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User, X, Film, Sparkles, Zap, Clapperboard, MessageSquare } from "lucide-react";

export function Chatbot() {
  const [messages, setMessages] = useState<{ text: string; sender: "user" | "bot" }[]>([
    {
      text: "Hey! I'm your CineMate. Need filmmaking help? 🎬",
      sender: "bot",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = async (userInput: string, context?: string): Promise<string> => {
    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: userInput, context }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error getting bot response:', error);
      return "Sorry, I'm having trouble connecting right now. Please try again later. 🤖";
    }
  };

  const handleSendMessage = async () => {
    if (inputValue.trim() === "") return;

    const userMessage = { text: inputValue, sender: "user" as const };
    const currentInput = inputValue;
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    setIsTyping(true);

    // Create context from previous messages (excluding the current one)
    const context = messages.slice(1).map(msg => `${msg.sender === 'user' ? 'User' : 'Assistant'}: ${msg.text}`).join('\n');

    try {
      const botResponseText = await getBotResponse(currentInput, context);
      const botResponse = {
        text: botResponseText,
        sender: "bot" as const,
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
      console.error('Error in handleSendMessage:', error);
      const errorResponse = {
        text: "Sorry, I'm having trouble responding right now. Please try again.",
        sender: "bot" as const,
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleToolSelect = (tool: string) => {
    setActiveTool(activeTool === tool ? null : tool);
    const botResponse = {
      text: `Selected: ${tool} tools. ${filmmakingTools.find(t => t.name === tool)?.description}`,
      sender: "bot" as const,
    };
    setMessages((prev) => [...prev, botResponse]);
  };

  const filmmakingTools = [
    { name: "Collab", icon: <Sparkles className="h-3 w-3" />, description: "Teamwork made easy" },
    { name: "Continuity", icon: <Clapperboard className="h-3 w-3" />, description: "Scene consistency" },
    { name: "Feedback", icon: <MessageSquare className="h-3 w-3" />, description: "Real-time reviews" },
    { name: "AI Tools", icon: <Zap className="h-3 w-3" />, description: "Smart assistance" },
    { name: "Budget", icon: <span className="text-xs">💰</span>, description: "Cost tracking" },
    { name: "Eco", icon: <span className="text-xs">🌱</span>, description: "Sustainable filmmaking" },
  ];

  const quickQuestions = [
    "Best collaboration tool?",
    "How to manage continuity?",
    "Budget tips?",
    "AI tools for editing?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Action Button */}
      {!isOpen ? (
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
          <Button
            onClick={toggleChatbot}
            className="relative rounded-full w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-xl flex items-center justify-center border-2 border-white"
          >
            <Film className="h-6 w-6 text-white" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-500"></span>
            </span>
          </Button>
        </div>
      ) : (
        /* Compact Chat Window */
        <Card className="w-80 bg-gradient-to-b from-white to-gray-50 shadow-2xl border border-gray-200 rounded-2xl overflow-hidden">
          {/* Minimalist Header */}
          <CardHeader className="flex flex-row items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-white border-b">
            <div className="flex items-center gap-2">
              <Avatar className="h-7 w-7 ring-2 ring-amber-500">
                <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white text-xs font-bold">
                  CM
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-sm font-bold text-gray-800">CineMate</CardTitle>
                <p className="text-xs text-gray-500">AI Film Assistant</p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleMinimize}
                className="h-6 w-6 hover:bg-amber-100"
              >
                <span className="text-xs">{isMinimized ? "↗" : "–"}</span>
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={toggleChatbot}
                className="h-6 w-6 hover:bg-amber-100"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>

          {!isMinimized && (
            <>
              <CardContent className="p-3">
                {/* Chat Messages */}
                <ScrollArea className="h-64 pr-2">
                  <div className="space-y-2">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                            message.sender === "user"
                              ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-br-none"
                              : "bg-gradient-to-r from-gray-100 to-gray-50 text-gray-800 rounded-bl-none border border-gray-200"
                          }`}
                        >
                          <p className="text-sm leading-tight">{message.text}</p>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex items-center gap-1">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-r from-gray-100 to-gray-50 border flex items-center justify-center">
                          <Bot className="h-3 w-3" />
                        </div>
                        <div className="flex gap-1">
                          <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                          <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                          <div className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Quick Questions */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {quickQuestions.map((q, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setInputValue(q);
                        setTimeout(handleSendMessage, 100);
                      }}
                      className="text-xs h-7 px-2 bg-white hover:bg-amber-50 border-gray-200 rounded-full"
                    >
                      {q}
                    </Button>
                  ))}
                </div>

                {/* Tools Grid */}
                <div className="mt-3 grid grid-cols-3 gap-1">
                  {filmmakingTools.map((tool) => (
                    <Button
                      key={tool.name}
                      variant={activeTool === tool.name ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleToolSelect(tool.name)}
                      className={`flex items-center gap-1 h-8 px-2 rounded-lg text-xs font-medium ${
                        activeTool === tool.name 
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-0' 
                          : 'bg-white hover:bg-amber-50 border-gray-200'
                      }`}
                    >
                      {tool.icon}
                      {tool.name}
                    </Button>
                  ))}
                </div>

                {/* Input Area */}
                <div className="mt-3 flex gap-1">
                  <Input
                    type="text"
                    placeholder="Ask me anything film-related..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1 text-sm h-9 rounded-full border-gray-300 focus:ring-2 focus:ring-amber-500"
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    size="icon" 
                    className="h-9 w-9 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-md"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {/* Status Bar */}
                <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    <span>Online</span>
                  </div>
                  <span>🎬 Made for filmmakers</span>
                </div>
              </CardContent>
            </>
          )}
        </Card>
      )}
    </div>
  );
}