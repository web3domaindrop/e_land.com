
import React from 'react';
import { ViewType } from '../types';
import { PencilRulerIcon, GpsIcon, ManualIcon, GovIcon, ConverterIcon, LegalIcon, CalculatorIcon, ProRataIcon } from './icons';

interface DashboardProps {
    setActiveView: (view: ViewType) => void;
}

const features: {id: ViewType, title: string, description: string, icon: React.ReactNode}[] = [
    {
        id: 'drawing',
        title: 'নকশা থেকে জমি মাপা',
        description: 'PDF/Image ফাইল থেকে স্কেল সেট করে জমি পরিমাপ করুন।',
        icon: <PencilRulerIcon />
    },
    {
        id: 'gps',
        title: 'সরেজমিন GPS মাপ',
        description: 'GPS ট্র্যাকিং ব্যবহার করে হেঁটে জমির সীমানা মাপুন।',
        icon: <GpsIcon />
    },
    {
        id: 'manual',
        title: 'ম্যানুয়াল ইনপুট',
        description: 'দৈর্ঘ্য ও প্রস্থ ইনপুট দিয়ে জমির ক্ষেত্রফল বের করুন।',
        icon: <ManualIcon />
    },
    {
        id: 'converter',
        title: 'ইউনিট কনভার্টার',
        description: 'জমির বিভিন্ন এককের মধ্যে রূপান্তর করুন।',
        icon: <ConverterIcon />
    },
    {
        id: 'traditional-converter',
        title: 'আনা-কড়া হিসাব',
        description: 'জমির আনা, কড়া, গন্ডা, ক্রান্তি ইত্যাদি ঐতিহ্যবাহী একক গণনা করুন।',
        icon: <CalculatorIcon />
    },
    {
        id: 'pro-rata-calculator',
        title: 'দাগভিত্তিক প্রো-রেটা হিসাব',
        description: 'একাধিক দাগে আপনার মোট কেনা জমির আনুপাতিক বণ্টন হিসাব করুন।',
        icon: <ProRataIcon />
    },
    {
        id: 'legal-assistant',
        title: 'আইনি সহকারী (AI)',
        description: 'জমির আইন ও নিয়মাবলী সম্পর্কে AI সহকারীর কাছে প্রশ্ন করুন।',
        icon: <LegalIcon />
    },
    {
        id: 'gov-portal',
        title: 'সরকারি ল্যান্ড পোর্টাল',
        description: 'ভূমি সংক্রান্ত সকল সরকারি ওয়েবসাইটে সরাসরি প্রবেশ করুন।',
        icon: <GovIcon />
    },
];

const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
  return (
    <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">স্বাগতম!</h1>
        <p className="text-gray-600 mb-8">E-Land.com আপনার জমি পরিমাপের সকল চাহিদা মেটাতে প্রস্তুত।</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
                <div 
                    key={feature.id}
                    onClick={() => setActiveView(feature.id)}
                    className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer flex flex-col items-start"
                >
                    <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full mb-4">
                        {feature.icon}
                    </div>
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h2>
                    <p className="text-gray-500 text-sm flex-grow">{feature.description}</p>
                    <span className="mt-4 text-emerald-600 font-semibold text-sm">শুরু করুন &rarr;</span>
                </div>
            ))}
        </div>
    </div>
  );
};

export default Dashboard;