import React from 'react';
import { Clock, ShoppingBag, LogOut } from 'lucide-react';

const Header: React.FC<{ onClearApiKey: () => void }> = ({ onClearApiKey }) => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-ntu-blue p-2 rounded-lg">
             <ShoppingBag className="text-white" size={24} />
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-ntu-blue tracking-tight">
            NTU Friendly Time Finder
          </h1>
        </div>
        <div className="flex items-center space-x-4">
           <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock size={16} />
              <span>即期品資訊</span>
           </div>
           <button
             onClick={onClearApiKey}
             className="flex items-center space-x-2 text-sm text-gray-500 hover:text-ntu-blue transition-colors"
             title="Change API Key"
           >
             <LogOut size={16} />
             <span className="hidden sm:inline">Change Key</span>
           </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
