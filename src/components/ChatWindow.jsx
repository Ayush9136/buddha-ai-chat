import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import MessageInput from './MessageInput';
import MessageBubble from './MessageBubble';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const chatRef = useRef(null);
  const chatSessionRef = useRef(null);

  useEffect(() => {
    const initChat = async () => {
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });


      const chat = await model.startChat();
      chatSessionRef.current = chat;
    };
    initChat();
  }, []);

  const handleSend = async (text) => {
    if (!text.trim()) return;
    if (!chatSessionRef.current) return;

    const userMessage = {
      id: Date.now(),
      sender: 'You',
      text,
      time: new Date().toLocaleTimeString(),
      isOwn: true,
    };
    setMessages((prev) => [...prev, userMessage]);
    setTyping(true);

    try {
      const chat = chatSessionRef.current;
      const result = await chat.sendMessage(text);
      const reply = result.response.text();

      const botMessage = {
        id: Date.now() + 1,
        sender: 'buddha',
        text: reply,
        time: new Date().toLocaleTimeString(),
        isOwn: false,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'Gemini',
          text: `⚠️ Gemini API error: ${err.message || 'Unknown error'}`,
          time: new Date().toLocaleTimeString(),
          isOwn: false,
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  return (
  
<div className="min-h-screen bg-[url('/assets/bg-buddha.jpg')] bg-cover bg-fixed font-buddhist text-gray-800">
      {/* Header */}
      <div className="bg-[#fefae0]/90 px-4 py-3 shadow-md text-center">
        <h1 className="text-2xl font-semibold text-[#283618] tracking-wide">🪷 Buddha AI Chat</h1>
      </div>

      {/* Chat Messages */}
      <div className="px-4 py-6 space-y-4 bg-[#faedcd]/80 backdrop-blur-sm">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} {...msg} />
        ))}
        {typing && (
          <div className="text-sm text-[#606c38] animate-pulse">Buddha AI is reflecting…</div>
        )}
      </div>

      {/* Input Box */}
      <div className="px-4 py-4 bg-[#fefae0]/90 sticky bottom-0 w-full shadow-inner">
        <MessageInput onSend={handleSend} />
      </div>
    </div>


  );

}