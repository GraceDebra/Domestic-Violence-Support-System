import React, { useState, useRef, useEffect } from 'react';
import { Send, X, Phone, ExternalLink, Shield, AlertTriangle } from 'lucide-react';
import config from '../config/config';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [showResources, setShowResources] = useState(false);
  const [currentResources, setCurrentResources] = useState([]);
  const [showQuickExit, setShowQuickExit] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Quick exit functionality
  const quickExit = () => {
    if (sessionId) {
      // Delete session from backend
      fetch(`${config.CHAT_API_BASE_URL}/session/${sessionId}`, { method: 'DELETE' });
    }
    // Clear local state
    setMessages([]);
    setSessionId(null);
    setCurrentResources([]);
    // Redirect to a safe site (could be weather, news, etc.)
    window.location.href = 'https://weather.com';
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setIsLoading(true);

    // Add user message to chat
    const newUserMessage = {
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newUserMessage]);

    try {
      const response = await fetch(`${config.CHAT_API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          session_id: sessionId
        }),
      });

      if (!response.ok) throw new Error('Failed to send message');

      const data = await response.json();
      
      // Update session ID
      setSessionId(data.session_id);

      // Add bot response to chat
      const botMessage = {
        role: 'bot',
        content: data.response,
        timestamp: new Date(),
        crisis_detected: data.crisis_detected,
        resources: data.resources
      };
      
      setMessages(prev => [...prev, botMessage]);
      
      // Update resources if provided
      if (data.resources && data.resources.length > 0) {
        setCurrentResources(data.resources);
        setShowResources(true);
      }

    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        role: 'bot',
        content: 'I apologize, but I\'m having trouble connecting right now. Please try again, or contact the National Domestic Violence Hotline at 1-800-799-7233 for immediate support.',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    
    <div className=" mx-72 max-w-4xl bg-white rounded-lg shadow-lg overflow-hidden ">
      {/* Header with safety features */}
      <div className="bg-purple-600 text-white p-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold">Emotional Support Chat</h2>
            <p className="text-purple-200 text-sm">Safe, confidential, and here for you</p>
          </div>
          {showQuickExit && (
            <button
              onClick={quickExit}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              title="Quick Exit - clears chat and redirects to weather.com"
            >
              <X size={16} />
              Quick Exit
            </button>
          )}
        </div>
      </div>

      {/* Safety disclaimer */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <div className="flex items-start">
          <Shield className="text-yellow-600 mt-1 mr-2" size={20} />
          <div className="text-sm">
            <p className="font-medium text-yellow-800">Safety Notice:</p>
            <p className="text-yellow-700">
              This is a support tool, not a replacement for professional help. 
              If you're in immediate danger, call <strong>911</strong> or the 
              National Domestic Violence Hotline at <strong>1-800-799-7233</strong>.
            </p>
          </div>
        </div>
      </div>

      <div className="flex h-96">
        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                <p className="mb-2">Hello, and welcome to a safe space.</p>
                <p>You can share what's on your mind, ask for resources, or just talk.</p>
                <p className="text-sm mt-4 text-gray-400">Your conversation is private and not stored permanently.</p>
              </div>
            )}
            
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-purple-600 text-white'
                      : message.crisis_detected
                      ? 'bg-red-100 border border-red-300 text-red-900'
                      : message.isError
                      ? 'bg-yellow-100 border border-yellow-300 text-yellow-900'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  {message.crisis_detected && (
                    <div className="flex items-center gap-1 mb-2 text-red-700">
                      <AlertTriangle size={16} />
                      <span className="text-xs font-medium">CRISIS DETECTED</span>
                    </div>
                  )}
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg px-4 py-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500 text-black"
                disabled={isLoading}
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Resources sidebar */}
        {showResources && currentResources.length > 0 && (
          <div className="w-80 border-l bg-gray-50 p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">Resources</h3>
              <button
                onClick={() => setShowResources(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={16} />
              </button>
            </div>
            
            <div className="space-y-3">
              {currentResources.map((resource, index) => (
                <div key={index} className="bg-white p-3 rounded-lg border">
                  <h4 className="font-medium text-sm text-gray-900 mb-2">
                    {resource.name}
                  </h4>
                  
                  {resource.phone && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <Phone size={14} />
                      <span>{resource.phone}</span>
                    </div>
                  )}
                  
                  {resource.text && (
                    <div className="text-sm text-gray-600 mb-1">
                      📱 {resource.text}
                    </div>
                  )}
                  
                  {resource.website && (
                    <a
                      href={resource.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-800"
                    >
                      <ExternalLink size={14} />
                      Visit Website
                    </a>
                  )}
                  
                  {resource.available && (
                    <div className="text-xs text-green-600 mt-2">
                      Available: {resource.available}
                    </div>
                  )}
                  
                  {resource.description && (
                    <p className="text-xs text-gray-500 mt-2">
                      {resource.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chatbot;