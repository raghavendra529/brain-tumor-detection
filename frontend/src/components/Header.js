import React from 'react';
import { Activity } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center">
      <div className="flex items-center gap-3 text-blue-700">
        <Activity className="w-8 h-8" />
        <h1 className="text-xl font-bold text-gray-800">AI Brain Tumor Detection System</h1>
      </div>
    </header>
  );
};

export default Header;