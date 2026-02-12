
import React from 'react';
import { Home, Compass, PlaySquare, Clock, ThumbsUp, History, Settings, Flag, HelpCircle, MessageSquare } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  if (!isOpen) return null;

  const NavItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
    <button className={`w-full flex items-center gap-5 px-3 py-2.5 rounded-xl transition-colors ${active ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'}`}>
      <Icon size={20} strokeWidth={active ? 2.5 : 2} />
      <span className="text-sm">{label}</span>
    </button>
  );

  return (
    <aside className="fixed top-14 left-0 bottom-0 w-64 bg-white overflow-y-auto z-40 hidden lg:block border-r border-gray-50 p-3">
      <div className="space-y-1">
        <NavItem icon={Home} label="Home" active />
        <NavItem icon={Compass} label="Explore" />
        <NavItem icon={PlaySquare} label="Subscriptions" />
      </div>
      
      <hr className="my-3 border-gray-100" />
      
      <div className="space-y-1">
        <h3 className="px-3 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider text-[11px]">Library</h3>
        <NavItem icon={History} label="History" />
        <NavItem icon={Clock} label="Watch Later" />
        <NavItem icon={ThumbsUp} label="Liked Videos" />
      </div>

      <hr className="my-3 border-gray-100" />

      <div className="space-y-1">
        <h3 className="px-3 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider text-[11px]">Settings</h3>
        <NavItem icon={Settings} label="Settings" />
        <NavItem icon={Flag} label="Report History" />
        <NavItem icon={HelpCircle} label="Help" />
        <NavItem icon={MessageSquare} label="Feedback" />
      </div>

      <div className="mt-8 px-3 text-[12px] text-gray-400 leading-tight">
        <p>© 2024 GemTube LLC</p>
        <p className="mt-2">Powered by Google Gemini</p>
      </div>
    </aside>
  );
};

export default Sidebar;
