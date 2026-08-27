import React, { useState } from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { generateCSS, generateJSON } from '../../utils/exportUtils';
import { Copy, Check } from 'lucide-react';

export default function TokenPanel() {
  const tokens = useDesignStore();
  const [format, setFormat] = useState('css');
  const [copied, setCopied] = useState(false);
  
  const getTokenString = () => {
    switch (format) {
      case 'css': return generateCSS(tokens);
      case 'json': return generateJSON({ colors: tokens.colors, typography: tokens.typography, spacing: tokens.spacing, radius: tokens.radius, shadows: tokens.shadows });
      default: return '';
    }
  };
  
  const tokenString = getTokenString();
  
  const handleCopy = () => {
    navigator.clipboard.writeText(tokenString).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Design Tokens</h2>
        <div className="flex gap-1">
          {['css', 'json'].map(f => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`px-2 py-1 text-xs rounded ${
                format === f 
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' 
                  : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      
      <div className="relative">
        <pre className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 text-xs font-mono overflow-auto max-h-[calc(100vh-200px)] whitespace-pre-wrap">
          {tokenString}
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 p-1.5 rounded bg-white dark:bg-gray-700 shadow-sm hover:bg-gray-100 dark:hover:bg-gray-600"
          title="Copy tokens"
        >
          {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
        </button>
      </div>
    </div>
  );
}