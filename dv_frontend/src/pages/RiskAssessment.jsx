import React, { useState } from 'react';
import { Shield, CheckCircle, Lock, MessageCircle, ArrowRight, Brain, Users, Clock } from 'lucide-react';
import Chatbot from './ChatBot';
import { useNavigate } from 'react-router-dom';
import config from '../config/config';

const RiskAssessment = () => {
  const [showChat, setShowChat] = useState(false);
  const navigate = useNavigate();

  // Simple chat toggle for demo (you'll replace this with router navigation)
  const handleChatToggle = () => {
    setShowChat(!showChat);
  };

  const handleStartAssessment = () => {
    // This would navigate to the assessment form
    alert('Assessment form would start here');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 min-w-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-purple-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">SafeHaven</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-purple-600 transition-colors">About</a>
              <a href="#resources" className="text-gray-600 hover:text-purple-600 transition-colors">Resources</a>
              <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium mb-6">
              <Brain className="w-4 h-4 mr-2" />
              AI-Powered Risk Assessment
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Know Your
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> Risk Level</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Take our confidential assessment to understand your current situation and receive 
            personalized safety recommendations. Our AI model has been trained on thousands of cases 
            to provide you with accurate insights.
          </p>

          {/* Accuracy Badge */}
          <div className="inline-flex items-center bg-green-50 border border-green-200 rounded-lg px-6 py-3 mb-12">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            <span className="text-green-800 font-semibold">97% Prediction Accuracy</span>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Take the Assessment?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding your risk level is the first step toward creating a safer future for yourself.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personalized Insights</h3>
              <p className="text-gray-600">
                Receive customized safety recommendations based on your unique situation and risk factors.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Complete Privacy</h3>
              <p className="text-gray-600">
                Your responses are completely confidential and anonymous. No personal information is stored.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Expert-Backed</h3>
              <p className="text-gray-600">
                Developed with domestic violence professionals and validated against real case outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Simple, quick, and completely confidential</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Answer Questions</h3>
              <p className="text-gray-600">Complete a brief questionnaire about your situation (5-10 minutes)</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-600">Our trained model analyzes your responses using proven risk factors</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Get Results</h3>
              <p className="text-gray-600">Receive your risk level and personalized safety recommendations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Take Control of Your Safety?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join thousands of others who have used our assessment to better understand their situation 
            and create safer futures.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <div className="flex items-center text-purple-100">
              <Clock className="w-5 h-5 mr-2" />
              <span>Takes 5-10 minutes</span>
            </div>
            <div className="flex items-center text-purple-100">
              <Lock className="w-5 h-5 mr-2" />
              <span>Completely anonymous</span>
            </div>
            <div className="flex items-center text-purple-100">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>97% accurate results</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/risk')}
            className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors inline-flex items-center shadow-lg"
          >
            Start Your Assessment
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          
          <p className="text-purple-200 text-sm mt-6">
            No registration required • Results provided immediately
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-purple-400 mr-2" />
                <span className="text-lg font-semibold">SafeSpace</span>
              </div>
              <p className="text-gray-400 text-sm">
                Providing confidential support and resources for domestic violence survivors.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Emergency</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Call 911 if in immediate danger</p>
                <p>National DV Hotline: 1-800-799-7233</p>
                <p>Crisis Text: Text START to 88788</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Safety Planning</p>
                <p>Legal Support</p>
                <p>Counseling Services</p>
                <p>Shelter Information</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>About Our Model</p>
                <p>Privacy Policy</p>
                <p>Terms of Service</p>
                <p>Contact Us</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 SafeSpace. All rights reserved. • This tool is not a substitute for professional help.</p>
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <button
        onClick={handleChatToggle}
        className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
        aria-label="Open chat support"
      >
        <MessageCircle size={24} />
      </button>

      {/* Simple Chat Modal (you'll replace this with router navigation) */}
      {showChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Chat Support</h3>
              <button onClick={handleChatToggle} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>
            <p className="text-gray-600 mb-4">
              Click below to access our confidential chat support.
            </p>
            <button 
    onClick={() => navigate('/chat')}
    className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors"
  >
    Start Chat
  </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RiskAssessment;