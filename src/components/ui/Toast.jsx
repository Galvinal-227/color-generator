import React, { useEffect } from 'react';
import { useDesignStore } from '../../store/useDesignStore';
import { Check } from 'lucide-react';

export default function Toast({ message }) {
  const { clearToast } = useDesignStore();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      clearToast();
    }, 3000);
    return () => clearTimeout(timer);
  }, [message, clearToast]);
  
  return (
    <div className="fixed bottom-4 right-4 z-[200] fade-in">
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg shadow-lg text-sm">
        <Check size={14} className="text-green-400" />
        {message}
      </div>
    </div>
  );
}