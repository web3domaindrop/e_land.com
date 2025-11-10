import React, { useState, useMemo, useEffect } from 'react';
import { SaveIcon, HistoryIcon, TrashIcon, BackIcon } from './icons';

const CONVERSION_RATES = {
    sqft: 1,
    shotok: 435.6,
    katha: 720,
    bigha: 14400,
    acre: 43560,
};

const units = [
    { key: 'sqft', label: 'স্কয়ার ফুট' },
    { key: 'shotok', label: 'শতক' },
    { key: 'katha', label: 'কাঠা' },
    { key: 'bigha', label: 'বিঘা' },
    { key: 'acre', label: 'একর' },
];

type CalculationResult = {
    sqft: string;
    shotok: string;
    katha: string;
    bigha: string;
    acre: string;
};

type CalculationHistory = {
    id: number;
    length: string;
    width: string;
    results: CalculationResult;
    timestamp: string;
};

const ManualInputTool: React.FC = () => {
    const [length, setLength] = useState('');
    const [width, setWidth] = useState('');
    const [history, setHistory] = useState<CalculationHistory[]>([]);
    const [isHistoryVisible, setIsHistoryVisible] = useState(false);

    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('manualInputHistory');
            if (savedHistory) {
                setHistory(JSON.parse(savedHistory));
            }
        } catch (error) {
            console.error("Failed to load calculation history:", error);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('manualInputHistory', JSON.stringify(history));
        } catch (error) {
            console.error("Failed to save calculation history:", error);
        }
    }, [history]);

    const results: CalculationResult | null = useMemo(() => {
        const len = parseFloat(length);
        const wid = parseFloat(width);

        if (isNaN(len) || isNaN(wid) || len <= 0 || wid <= 0) {
            return null;
        }

        const areaInSqft = len * wid;

        const calculatedValues = {
            sqft: (areaInSqft / CONVERSION_RATES.sqft).toFixed(3),
            shotok: (areaInSqft / CONVERSION_RATES.shotok).toFixed(3),
            katha: (areaInSqft / CONVERSION_RATES.katha).toFixed(3),
            bigha: (areaInSqft / CONVERSION_RATES.bigha).toFixed(3),
            acre: (areaInSqft / CONVERSION_RATES.acre).toFixed(3),
        };
        
        Object.keys(calculatedValues).forEach(key => {
            const k = key as keyof typeof calculatedValues;
            calculatedValues[k] = parseFloat(calculatedValues[k]).toString();
        });

        return calculatedValues;
    }, [length, width]);
    
    const handleSaveCalculation = () => {
        if (!results) return;

        const newEntry: CalculationHistory = {
            id: Date.now(),
            length,
            width,
            results,
            timestamp: new Date().toISOString(),
        };
        
        const isDuplicate = history.some(item => item.length === length && item.width === width);
        if (!isDuplicate) {
            setHistory(prev => [newEntry, ...prev]);
        } else {
            alert("এই হিসাবটি ইতিমধ্যে সেভ করা আছে।");
        }
    };

    const handleReuseCalculation = (entry: CalculationHistory) => {
        setLength(entry.length);
        setWidth(entry.width);
        setIsHistoryVisible(false);
    };

    const handleDeleteCalculation = (id: number) => {
        setHistory(prev => prev.filter(item => item.id !== id));
    };

    const handleClearHistory = () => {
        if (window.confirm('আপনি কি সকল সেভ করা হিসাব মুছে ফেলতে চান?')) {
            setHistory([]);
        }
    };

    return (
      <div className="w-full max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg border">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">জমির মাপ দিন (ফুট)</h3>
                <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">দৈর্ঘ্য (Length)</label>
                      <input 
                        type="number"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
                        placeholder="e.g., 100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">প্রস্থ (Width)</label>
                      <input 
                        type="number"
                        value={width}
                        onChange={(e) => setWidth(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
                        placeholder="e.g., 50"
                      />
                    </div>
                </div>
            </div>
            <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800">ফলাফল</h3>
                     {results && (
                        <button
                            onClick={handleSaveCalculation}
                            title="হিসাব সেভ করুন"
                            className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            <SaveIcon />
                        </button>
                    )}
                </div>
                {results ? (
                    <div className="space-y-2">
                        {units.map(unit => (
                            <div key={unit.key} className="flex justify-between items-center bg-white p-3 rounded-md">
                                <span className="font-medium text-gray-600">{unit.label}:</span>
                                <span className="font-bold text-lg text-emerald-600">{results[unit.key as keyof typeof results]}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        সঠিক দৈর্ঘ্য ও প্রস্থ লিখুন
                    </div>
                )}
            </div>
        </div>

        {/* History Section */}
        <div className="mt-8">
            <div className="flex justify-start">
                <button 
                    onClick={() => setIsHistoryVisible(!isHistoryVisible)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                    aria-controls="history-panel"
                    aria-expanded={isHistoryVisible}
                >
                    <HistoryIcon />
                    <span>{isHistoryVisible ? 'হিস্ট্রি লুকান' : `হিস্ট্রি দেখুন (${history.length})`}</span>
                </button>
            </div>

            {isHistoryVisible && (
                <div id="history-panel" className="mt-4 bg-white p-4 sm:p-6 rounded-xl shadow-lg border">
                    {history.length > 0 ? (
                        <>
                             <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold text-gray-800">সেভ করা হিসাব</h3>
                                <button
                                    onClick={handleClearHistory}
                                    className="flex items-center gap-2 px-3 py-1.5 bg-red-100 text-red-700 text-sm rounded-md hover:bg-red-200 transition-colors"
                                >
                                    <TrashIcon />
                                    <span>সব মুছুন</span>
                                </button>
                            </div>
                            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                                {history.map(item => (
                                    <div key={item.id} className="bg-gray-50 p-3 rounded-lg border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                                        <div>
                                            <p className="font-semibold text-gray-800 text-sm sm:text-base">
                                                {item.length} ফুট × {item.width} ফুট = <span className="text-emerald-600 font-bold">{item.results.shotok} শতক</span>
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {new Date(item.timestamp).toLocaleString('bn-BD')}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 self-end sm:self-center">
                                            <button onClick={() => handleReuseCalculation(item)} title="পুনরায় ব্যবহার করুন" className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"><BackIcon /></button>
                                            <button onClick={() => handleDeleteCalculation(item.id)} title="মুছে ফেলুন" className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"><TrashIcon /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <p className="text-center text-gray-500 py-4">কোনো সেভ করা হিসাব নেই।</p>
                    )}
                </div>
            )}
        </div>
      </div>
    );
};

export default ManualInputTool;
