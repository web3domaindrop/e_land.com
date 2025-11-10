
import React from 'react';
import { GovLink } from '../types';
import { GovIcon, LinkIcon } from './icons';

const govLinksData: GovLink[] = [
  {
    title: 'ভূমি তথ্য ব্যাংক',
    description: 'দেশের সকল ভূমি সংক্রান্ত তথ্যের ভান্ডার।',
    url: 'https://land.gov.bd',
    icon: <GovIcon />,
  },
  {
    title: 'ই-নামজারি (e-Namjari)',
    description: 'অনলাইনে নামজারির আবেদন ও অবস্থা যাচাই করুন।',
    url: 'https://mutation.land.gov.bd',
    icon: <GovIcon />,
  },
  {
    title: 'ভূমি উন্নয়ন কর',
    description: 'অনলাইনে জমির খাজনা পরিশোধ করুন।',
    url: 'https://ldtax.gov.bd',
    icon: <GovIcon />,
  },
  {
    title: 'খতিয়ান ও দাগ দেখুন',
    description: 'অনলাইনে খতিয়ান ও দাগের তথ্য অনুসন্ধান করুন।',
    url: 'https://www.eporcha.gov.bd',
    icon: <GovIcon />,
  },
   {
    title: 'ভূমি সেবা পোর্টাল',
    description: 'সকল ভূমি সেবার জন্য সমন্বিত সরকারি পোর্টাল।',
    url: 'https://land.gov.bd',
    icon: <GovIcon />,
  },
  {
    title: 'সার্ভে অফিস (DLRS)',
    description: 'ভূমি রেকর্ড ও জরিপ অধিদপ্তরের অফিসিয়াল সাইট।',
    url: 'https://dlrs.gov.bd',
    icon: <GovIcon />,
  },
];

const GovLinks: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">সরকারি জমি সংক্রান্ত সাইট</h1>
      <p className="text-gray-600 mb-8">
        বাংলাদেশের গুরুত্বপূর্ণ ভূমি সেবা সম্পর্কিত সরকারি ওয়েবসাইটে সরাসরি প্রবেশ করুন।
      </p>
      <div className="space-y-4">
        {govLinksData.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white p-5 rounded-lg shadow-md hover:shadow-lg hover:border-emerald-500 border border-transparent transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="text-emerald-500 bg-emerald-50 p-3 rounded-lg">
                        {link.icon}
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600">{link.title}</h2>
                        <p className="text-sm text-gray-500">{link.description}</p>
                    </div>
                </div>
                <div className="text-gray-400 group-hover:text-emerald-600 transition-colors">
                    <LinkIcon />
                </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default GovLinks;
