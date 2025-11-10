
import React from 'react';
import { ViewType, NavItem } from '../types';
import { DashboardIcon, PencilRulerIcon, GpsIcon, ManualIcon, ShapeIcon, PdfIcon, ConverterIcon, GovIcon, LogoIcon, LegalIcon, InfoIcon, CalculatorIcon, ProRataIcon } from './icons';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { id: 'drawing', label: 'নকশা থেকে মাপ', icon: <PencilRulerIcon /> },
  { id: 'gps', label: 'সরেজমিন GPS মাপ', icon: <GpsIcon /> },
  { id: 'manual', label: 'দৈর্ঘ্য × প্রস্থ', icon: <ManualIcon /> },
  { id: 'irregular', label: 'চতুর্ভুজ/অস্বাভাবিক', icon: <ShapeIcon /> },
  { id: 'reports', label: 'PDF রিপোর্ট', icon: <PdfIcon /> },
  { id: 'converter', label: 'ইউনিট কনভার্টার', icon: <ConverterIcon /> },
  { id: 'traditional-converter', label: 'আনা-কড়া হিসাব', icon: <CalculatorIcon /> },
  { id: 'pro-rata-calculator', label: 'দাগভিত্তিক প্রো-রেটা হিসাব', icon: <ProRataIcon /> },
  { id: 'gov-portal', label: 'সরকারি পোর্টাল', icon: <GovIcon /> },
  { id: 'legal-assistant', label: 'আইনি সহকারী', icon: <LegalIcon /> },
  { id: 'about', label: 'আমাদের সম্পর্কে', icon: <InfoIcon /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen, setIsOpen }) => {
  const handleNavigation = (view: ViewType) => {
    setActiveView(view);
    if(window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <div className={`fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
      <aside className={`fixed top-0 left-0 z-30 h-full w-64 bg-white shadow-xl transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:flex-shrink-0 md:shadow-lg`}>
        <div className="flex items-center justify-center p-6 border-b">
           <div className="flex items-center space-x-2">
            <LogoIcon />
            <span className="text-xl font-bold text-gray-800"><span className="text-emerald-600">E-Land</span>.com</span>
          </div>
        </div>
        <nav className="mt-6">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="px-4 py-1">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.id);
                  }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeView === item.id
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;