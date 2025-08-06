import React from 'react';
import ChatWindow from './components/ChatWindow';

export default function App() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-2xl p-4 bg-white rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4">Buddha AI Chat</h1>
        <ChatWindow />
      </div>
    </div>
  );
}