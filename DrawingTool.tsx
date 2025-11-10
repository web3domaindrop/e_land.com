import React, { useState } from 'react';
import { FileUploadIcon, PanIcon, DrawIcon, TextIcon, EraserIcon } from './icons';

const DrawingTool: React.FC = () => {
  const [activeTool, setActiveTool] = useState('pan');

  // Fix: Use React.PropsWithChildren to correctly type the component props, making `children` optional and resolving the type error.
  const ToolbarButton = ({ tool, label, children }: React.PropsWithChildren<{ tool: string; label: string }>) => (
    <button
      onClick={() => setActiveTool(tool)}
      title={label}
      className={`p-2 rounded-md transition-colors ${
        activeTool === tool ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Control Panel */}
      <div className="lg:col-span-1 bg-gray-50 p-4 rounded-lg border">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">কন্ট্রোল প্যানেল</h3>
        
        {/* File Upload */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">১. নকশা আপলোড করুন</label>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
            <FileUploadIcon />
            <span>PDF/Image ফাইল বাছাই করুন</span>
          </button>
        </div>

        {/* Scale Setting */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">২. স্কেল সেট করুন</label>
          <div className="bg-white p-3 rounded-md border space-y-2">
            <p className="text-xs text-gray-500">নকশার উপর একটি লাইন এঁকে তার আসল দৈর্ঘ্য লিখুন।</p>
            <div className="flex items-center gap-2">
              <input 
                type="number"
                placeholder="দৈর্ঘ্য"
                className="block w-full px-2 py-1.5 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
              />
              <select className="block w-auto px-2 py-1.5 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500">
                <option>ফুট</option>
                <option>লিংক</option>
                <option>মিটার</option>
              </select>
            </div>
            <button className="w-full px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-semibold hover:bg-emerald-700">
              স্কেল সেট করুন
            </button>
          </div>
        </div>

        {/* Measurement Result */}
        <div>
           <label className="block text-sm font-medium text-gray-700 mb-2">৩. পরিমাপের ফলাফল</label>
           <div className="bg-white p-3 rounded-md border space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-gray-600">ক্ষেত্রফল (Area):</span>
                    <span className="font-semibold text-emerald-600">... শতক</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-600">পরিধি (Perimeter):</span>
                    <span className="font-semibold text-emerald-600">... ফুট</span>
                </div>
           </div>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="lg:col-span-2 bg-gray-200 min-h-[50vh] lg:min-h-0 rounded-lg border-2 border-dashed relative flex items-center justify-center">
        <p className="text-gray-500">আপনার নকশা এখানে দেখা যাবে</p>
        
        {/* Toolbar */}
        <div className="absolute top-3 left-3 bg-white p-2 rounded-lg shadow-lg flex items-center gap-2 border">
            <ToolbarButton tool="pan" label="Pan/Move"><PanIcon /></ToolbarButton>
            <ToolbarButton tool="draw" label="Draw Boundary"><DrawIcon /></ToolbarButton>
            <ToolbarButton tool="text" label="Add Text/Plot No."><TextIcon /></ToolbarButton>
            <ToolbarButton tool="eraser" label="Erase"><EraserIcon /></ToolbarButton>
        </div>
      </div>
    </div>
  );
};

export default DrawingTool;