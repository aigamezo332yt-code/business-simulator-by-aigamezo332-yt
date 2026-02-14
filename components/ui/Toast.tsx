import React from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type }) => {
  return (
    <div className={`fixed top-16 left-1/2 transform -translate-x-1/2 z-[100] px-6 py-3 rounded-full shadow-xl transition-all animate-slide-up flex items-center space-x-2 border-2 border-white/20 backdrop-blur-md ${
      type === 'error' ? 'bg-red-500 text-white' : 'bg-green-600 text-white'
    }`}>
      <span className="font-bold text-sm shadow-sm">{message}</span>
    </div>
  );
};