
import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';

export default function MessageInput({ onSend }) {
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="flex items-center gap-2 bg-white border rounded-full px-4 py-2">
      <input
        type="text"
        className="flex-1 bg-transparent outline-none text-gray-800 placeholder:text-gray-400"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        onClick={handleSubmit}
        className="text-[#283618] hover:text-[#606c38] transition"
        title="Send"
      >
        <FiSend size={20} />
      </button>
    </div>
  );
}
