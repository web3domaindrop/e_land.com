import React from 'react';

const GpsTool: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Area */}
      <div className="lg:col-span-2 bg-gray-200 min-h-[40vh] lg:min-h-[50vh] rounded-lg border-2 border-dashed relative flex items-center justify-center">
        <p className="text-gray-500">Google Map এখানে লোড হবে</p>
      </div>

      {/* GPS Control Panel */}
      <div className="lg:col-span-1 bg-gray-50 p-4 rounded-lg border">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">GPS কন্ট্রোল</h3>
        
        <div className="space-y-3 mb-6">
            <button className="w-full px-4 py-3 bg-emerald-600 text-white rounded-md font-semibold hover:bg-emerald-700 transition-colors">
              ট্র্যাকিং শুরু করুন
            </button>
            <div className="grid grid-cols-2 gap-3">
                 <button className="w-full px-4 py-2 bg-yellow-500 text-white rounded-md font-semibold hover:bg-yellow-600">
                    বিরাম (Pause)
                </button>
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700">
                    প্লট সেভ করুন
                </button>
            </div>
        </div>

        <div>
           <h4 className="text-md font-semibold text-gray-700 mb-2">লাইভ ডেটা</h4>
           <div className="bg-white p-3 rounded-md border space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-600">ক্ষেত্রফল (Area):</span>
                    <span className="font-semibold text-emerald-600">0.00 শতক</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600">পরিধি (Perimeter):</span>
                    <span className="font-semibold text-emerald-600">0.00 ফুট</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-gray-600">অতিক্রান্ত দূরত্ব:</span>
                    <span className="font-semibold text-emerald-600">0.00 মিটার</span>
                </div>
                <div className="flex justify-between pt-2 border-t mt-2">
                    <span className="text-gray-600">GPS Accuracy:</span>
                    <span className="font-semibold text-green-600">High</span>
                </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GpsTool;
