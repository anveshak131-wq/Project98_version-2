import React from 'react';
import { BookOpen, Brain } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-600" />
              <BookOpen className="h-6 w-6 text-indigo-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">
              AI Article Finder
            </h1>
          </div>
          <div className="text-sm text-gray-600">
            Powered by AI • For Students
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

