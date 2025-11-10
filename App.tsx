
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import { ViewType } from './types';
import Dashboard from './components/Dashboard';
import GovLinks from './components/GovLinks';
import MeasurementTool from './components/MeasurementTool';
import UnitConverter from './components/UnitConverter';
import LegalAssistant from './components/LegalAssistant';
import AboutPage from './components/AboutPage';
import TraditionalConverter from './components/TraditionalConverter';
import ProRataCalculator from './components/ProRataCalculator';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard setActiveView={setActiveView} />;
      case 'drawing':
        return <MeasurementTool type="drawing" />;
      case 'gps':
        return <MeasurementTool type="gps" />;
      case 'manual':
        return <MeasurementTool type="manual" />;
      case 'irregular':
        return <MeasurementTool type="irregular" />;
      case 'reports':
        return <MeasurementTool type="reports" />;
      case 'converter':
        return <UnitConverter />;
      case 'traditional-converter':
        return <TraditionalConverter />;
      case 'pro-rata-calculator':
        return <ProRataCalculator />;
      case 'gov-portal':
        return <GovLinks />;
      case 'legal-assistant':
        return <LegalAssistant />;
      case 'about':
        return <AboutPage />;
      default:
        return <Dashboard setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        isOpen={isSidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;