import React from 'react';
import { LogoIcon, MenuIcon } from './icons';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md z-10">
      <div className="flex items-center space-x-3">
        <LogoIcon />
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          <span className="text-emerald-600">E-Land</span>.com
        </h1>
      </div>
      <button onClick={toggleSidebar} className="md:hidden text-gray-600 hover:text-emerald-600">
        <MenuIcon />
      </button>
    </header>
  );
};

export default Header;