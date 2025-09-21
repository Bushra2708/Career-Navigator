import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from './AppIcon';
import Button from './ui/Button';
import { getStreamingChatbotResponse } from '../services/aiService';

const AICareerChatbot = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'bot',
      content: "Hi! I'm CareerBot, your AI career guidance assistant. I'm here to help you with career exploration, skills development, job search strategies, and more. What can I help you with today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef?.current) {
      inputRef?.current?.focus();
    }
  }, [isOpen]);

  const quickPrompts = [
    "What career matches my skills?",
    "How do I switch careers?",
    "What skills should I learn?",
    "Interview preparation tips",
    "Resume writing advice",
    "Salary negotiation help"
  ];

  const handleSendMessage = async () => {
    if (!inputMessage?.trim() || isLoading) return;

    const userMessage = {
      id: Date.now()?.toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Create conversation context from recent messages
      const conversationContext = messages?.slice(-6)?.map(msg => ({
        role: msg?.type === 'user' ? 'user' : 'assistant',
        content: msg?.content
      }));

      // Use streaming for better UX
      setIsStreaming(true);
      const streamingMessageId = Date.now()?.toString() + '_bot';
      
      setMessages(prev => [...prev, {
        id: streamingMessageId,
        type: 'bot',
        content: '',
        timestamp: new Date(),
        streaming: true
      }]);

      await getStreamingChatbotResponse(
        inputMessage,
        conversationContext,
        (chunk) => {
          setMessages(prev => prev?.map(msg => 
            msg?.id === streamingMessageId 
              ? { ...msg, content: msg?.content + chunk }
              : msg
          ));
        }
      );

      // Mark streaming as complete
      setMessages(prev => prev?.map(msg => 
        msg?.id === streamingMessageId 
          ? { ...msg, streaming: false }
          : msg
      ));

    } catch (error) {
      console.error('Error getting chatbot response:', error);
      setMessages(prev => [...prev, {
        id: Date.now()?.toString(),
        type: 'bot',
        content: "I apologize, but I'm having trouble responding right now. Please try again in a moment.",
        timestamp: new Date(),
        error: true
      }]);
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const handleQuickPrompt = (prompt) => {
    setInputMessage(prompt);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const formatMessageContent = (content) => {
    return content?.split('\n')?.map((line, index) => (
      <React.Fragment key={index}>
        {line}
        {index < content?.split('\n')?.length - 1 && <br />}
      </React.Fragment>
    ));
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 flex items-center justify-center"
      >
        <Icon name="MessageCircle" size={24} color="white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-card rounded-xl shadow-2xl border border-border z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Icon name="Bot" size={20} color="white" />
            </div>
            <div>
              <h3 className="font-semibold">CareerBot</h3>
              <p className="text-xs opacity-90">AI Career Assistant</p>
            </div>
          </div>
          <button
            onClick={onToggle}
            className="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <Icon name="X" size={20} color="white" />
          </button>
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages?.map((message) => (
            <motion.div
              key={message?.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-lg ${
                  message?.type === 'user' ?'bg-primary text-white'
                    : message?.error
                    ? 'bg-red-100 text-red-800' :'bg-gray-100 text-gray-800'
                }`}
              >
                <div className="text-sm">
                  {formatMessageContent(message?.content)}
                  {message?.streaming && (
                    <span className="inline-block w-2 h-4 ml-1 bg-current opacity-50 animate-pulse" />
                  )}
                </div>
                <div className={`text-xs mt-1 opacity-70`}>
                  {message?.timestamp?.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Quick Prompts */}
        {messages?.length <= 1 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground text-center">Quick prompts to get started:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickPrompts?.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleQuickPrompt(prompt)}
                  className="text-xs p-2 bg-gray-100 hover:bg-gray-200 rounded-md text-left transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      {/* Input */}
      <div className="border-t border-border p-4">
        <div className="flex space-x-2">
          <textarea
            ref={inputRef}
            value={inputMessage}
            onChange={(e) => setInputMessage(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about your career..."
            className="flex-1 resize-none rounded-lg border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            rows="2"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={isLoading || !inputMessage?.trim()}
            size="sm"
            className="self-end"
            iconName={isLoading ? "Loader" : "Send"}
          >
            {isLoading ? '' : ''}
          </Button>
        </div>
        {isLoading && (
          <div className="flex items-center space-x-2 mt-2 text-xs text-muted-foreground">
            <Icon name="Loader" size={16} className="animate-spin" />
            <span>CareerBot is thinking...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AICareerChatbot;