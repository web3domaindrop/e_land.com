import React from 'react';
import { PencilRulerIcon, GpsIcon, ManualIcon, ShapeIcon, PdfIcon } from './icons';
import DrawingTool from './DrawingTool';
import GpsTool from './GpsTool';
import ManualInputTool from './ManualInputTool';
import ReportGenerator from './ReportGenerator';
import IrregularShapeTool from './IrregularShapeTool';

type ToolType = 'drawing' | 'gps' | 'manual' | 'irregular' | 'reports';

interface MeasurementToolProps {
  type: ToolType;
}

const toolDetails = {
  drawing: {
    title: 'নকশা থেকে জমি মাপা (Drawing Mode)',
    description: 'জমির PDF/ছবি আপলোড করে, স্কেল সেট করে, সীমানা এঁকে ক্ষেত্রফল পরিমাপ করুন।',
    icon: <PencilRulerIcon />,
  },
  gps: {
    title: 'সরেজমিন GPS মাপ (Live Tracking)',
    description: 'ডিভাইসের GPS চালু করে জমির সীমানা বরাবর হেঁটে স্বয়ংক্রিয়ভাবে ক্ষেত্রফল গণনা করুন।',
    icon: <GpsIcon />,
  },
  manual: {
    title: 'দৈর্ঘ্য × প্রস্থ লিখে জমি মাপ (Manual Input)',
    description: 'জমির দৈর্ঘ্য ও প্রস্থ ইনপুট করে সহজেই ক্ষেত্রফল বিভিন্ন এককে দেখুন।',
    icon: <ManualIcon />,
  },
  irregular: {
    title: 'চতুর্ভুজ বা অস্বাভাবিক জমি মাপ (Irregular Shape)',
    description: 'জমির চারটি বাহু ও একটি কর্ণের দৈর্ঘ্য ইনপুট করে চতুর্ভুজ আকৃতির জমির নিখুঁত পরিমাপ করুন।',
    icon: <ShapeIcon />,
  },
  reports: {
    title: 'PDF রিপোর্ট জেনারেটর',
    description: 'পরিমাপ করা জমির তথ্য, দাগ নম্বর, ও লোগো সহ প্রফেশনাল PDF রিপোর্ট তৈরি করুন।',
    icon: <PdfIcon />,
  },
};

const MeasurementTool: React.FC<MeasurementToolProps> = ({ type }) => {
  const details = toolDetails[type];

  const renderTool = () => {
    switch (type) {
      case 'drawing':
        return <DrawingTool />;
      case 'gps':
        return <GpsTool />;
      case 'manual':
        return <ManualInputTool />;
      case 'irregular':
        return <IrregularShapeTool />;
      case 'reports':
        return <ReportGenerator />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-lg">
      <div className="flex items-start space-x-4 mb-6">
        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full shrink-0">
          {details.icon}
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">{details.title}</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">{details.description}</p>
        </div>
      </div>
      
      <div className="mt-6">
        {renderTool()}
      </div>
    </div>
  );
};

export default MeasurementTool;