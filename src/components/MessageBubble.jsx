
import React from 'react';

export default function MessageBubble({ sender, text, isOwn }) {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] px-4 py-2 rounded-2xl shadow-sm ${
          isOwn
            ? 'bg-[#d4a373] text-white rounded-br-none'
            : 'bg-white text-gray-800 rounded-bl-none'
        }`}
      >
        <div className="text-xs text-gray-500 mb-1">
          {isOwn ? 'You' : '🧘 Buddha AI'}
        </div>
        <div className="whitespace-pre-line">{text}</div>
      </div>
    </div>
  );
}
