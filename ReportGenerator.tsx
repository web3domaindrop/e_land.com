import React from 'react';

const ReportGenerator: React.FC = () => {
    return (
        <div className="w-full max-w-2xl mx-auto text-left space-y-4 bg-gray-50 p-6 rounded-lg border">
            <h3 className="text-lg font-semibold text-center mb-4 text-gray-800">রিপোর্টের জন্য তথ্য পূরণ করুন</h3>
            
            <div>
                <label className="block text-sm font-medium text-gray-700">মৌজার নাম (Mouza Name)</label>
                <input type="text" placeholder="যেমন, रामपुर" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">দাগ নাম্বার (Plot No.)</label>
                    <input type="text" placeholder="101" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">খতিয়ান নম্বর (Khatian No.)</label>
                    <input type="text" placeholder="505" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-gray-700">মালিকের নাম (Owner's Name)</label>
                <input type="text" placeholder="মোঃ আব্দুল করিম" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
            </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">জমির আয়তন (Area)</label>
                    <input type="text" placeholder="5.25 শতক" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">মাপের তারিখ (Date)</label>
                    <input type="date" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
            </div>
            
            <div className="pt-2">
                <label className="block text-sm font-medium text-gray-700">সার্ভেয়ারের নাম (Surveyor)</label>
                <input type="text" placeholder="আপনার নাম" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">প্রতিষ্ঠানের নাম (Company)</label>
                <input type="text" placeholder="আপনার প্রতিষ্ঠানের নাম" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
            </div>

            <div className="pt-4 text-center">
                <button className="bg-emerald-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-emerald-700 transition-colors w-full sm:w-auto">
                    PDF রিপোর্ট তৈরি করুন
                </button>
            </div>
        </div>
    );
};

export default ReportGenerator;