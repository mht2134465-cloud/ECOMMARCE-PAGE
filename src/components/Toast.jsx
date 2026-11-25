import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#171a22] border border-[#c7a762]/40 text-white px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md animate-fade-in max-w-sm">
      <CheckCircle2 className="w-4 h-4 text-[#c7a762] shrink-0" />
      <span className="text-xs font-medium text-neutral-200">{toast.message}</span>
      <button
        onClick={onClose}
        className="text-neutral-400 hover:text-white p-0.5 ml-2"
        aria-label="Dismiss toast"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
