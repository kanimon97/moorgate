import React from 'react';
import { Phone, Loader2 } from 'lucide-react';
import { CallStatus } from '../types';

interface ControlPanelProps {
  status: CallStatus['status'];
  onToggleCall: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  status,
  onToggleCall,
}) => {
  const isLoading = status === 'loading';
  const isActive = status === 'active';

  return (
    <div className="fixed bottom-[18%] sm:bottom-[25%] left-0 w-full pb-2 pt-2 transition-colors duration-300 flex flex-col items-center justify-center gap-2 z-10">
      
      {/* Main Action Button */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={onToggleCall}
          disabled={isLoading}
          className={`
            relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 touch-manipulation
            ${isActive 
              ? 'bg-red-500 hover:bg-red-600 text-white scale-100 hover:scale-105' 
              : 'bg-black hover:bg-gray-800 text-white dark:bg-white dark:text-black dark:hover:bg-gray-200 scale-100 hover:scale-105'}
            ${isLoading ? 'cursor-wait opacity-80 scale-95' : ''}
          `}
          aria-label={isLoading ? 'Connecting' : isActive ? 'End Call' : 'Start Call'}
        >
          {isLoading ? (
            <Loader2 className="animate-spin w-6 h-6 sm:w-7 sm:h-7" />
          ) : isActive ? (
            <Phone className="w-6 h-6 sm:w-7 sm:h-7 rotate-135" />
          ) : (
            <Phone className="w-6 h-6 sm:w-7 sm:h-7" />
          )}
        </button>

        <span className="text-xs sm:text-sm font-semibold tracking-wider text-gray-400 dark:text-zinc-500 uppercase transition-colors duration-300 text-center px-2">
          {isLoading ? 'Connecting...' : isActive ? 'End Call' : 'Start Call'}
        </span>
      </div>
    </div>
  );
};