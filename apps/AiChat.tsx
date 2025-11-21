import React, { useState, useRef, useEffect } from 'react';
import { generateTerminalResponse } from '../services/geminiService';

interface Log {
  type: 'user' | 'system';
  text: string;
}

export const AiChatApp: React.FC = () => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<Log[]>([
    { type: 'system', text: 'Turbo AI v1.0 initialized...' },
    { type: 'system', text: 'Ready for query. Type command or question.' }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input;
    setInput('');
    setLogs(prev => [...prev, { type: 'user', text: `> ${userText}` }]);
    setLoading(true);

    const history = logs.slice(-5).map(l => l.text);
    const response = await generateTerminalResponse(userText, history);

    setLogs(prev => [...prev, { type: 'system', text: response }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-black font-mono text-tui-green p-2 text-sm overflow-hidden">
      <div className="flex-1 overflow-y-auto space-y-2 p-1 mb-2 scrollbar-hide">
        {logs.map((log, i) => (
          <div key={i} className={log.type === 'user' ? 'text-tui-white' : 'text-tui-green'}>
            {log.text}
          </div>
        ))}
        {loading && <div className="animate-pulse">Processing data... ■</div>}
        <div ref={bottomRef} />
      </div>
      
      <form onSubmit={handleSubmit} className="flex border-t border-tui-green pt-2">
        <span className="mr-2">{'>'}</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none border-none text-tui-white placeholder-gray-700"
          placeholder="Enter command..."
          autoFocus
        />
      </form>
    </div>
  );
};