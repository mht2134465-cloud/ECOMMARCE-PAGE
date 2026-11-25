import React from 'react';
import { Check, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#1c1a18] border border-[#efe9de]/15 text-[#efe9de] px-4 py-2.5 rounded-lg shadow-xl backdrop-blur-sm max-w-sm">
      <Check className="w-3.5 h-3.5 text-[#efe9de] shrink-0" />
      <span className="text-xs font-normal text-[#efe9de]">{toast.message}</span>
      <button
        onClick={onClose}
        className="text-[#8a847a] hover:text-[#efe9de] p-0.5 ml-2"
        aria-label="Dismiss notification"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}
