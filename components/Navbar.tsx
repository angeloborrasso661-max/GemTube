
import React, { useState } from 'react';
import { Search, Menu, Video, Bell, User, Mic } from 'lucide-react';

interface NavbarProps {
  onSearch: (query: string) => void;
  toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, toggleSidebar }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-white flex items-center justify-between px-4 z-50 border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-1 cursor-pointer" onClick={() => window.location.hash = ''}>
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
          </div>
          <span className="font-bold text-xl tracking-tighter">GemTube</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl flex items-center gap-4 px-4">
        <form onSubmit={handleSubmit} className="flex flex-1 items-center">
          <div className="flex flex-1 items-center border border-gray-300 rounded-l-full px-4 py-1.5 focus-within:border-blue-500 shadow-inner">
            <Search size={18} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-transparent outline-none text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button className="bg-gray-50 border border-l-0 border-gray-300 rounded-r-full px-5 py-1.5 hover:bg-gray-100 transition-colors">
            <Search size={18} className="text-gray-600" />
          </button>
        </form>
        <button className="p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
          <Mic size={20} className="text-gray-700" />
        </button>
      </div>

      <div className="flex items-center gap-1 sm:gap-3">
        <button className="p-2 hover:bg-gray-100 rounded-full hidden sm:block">
          <Video size={20} />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full hidden sm:block">
          <Bell size={20} />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
            JD
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
