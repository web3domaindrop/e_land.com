import React, { useState, useMemo } from 'react';

const TraditionalConverter: React.FC = () => {
    // State for traditional unit inputs
    const [ana, setAna] = useState('');
    const [gonda, setGonda] = useState('');
    const [kora, setKora] = useState('');
    const [kranti, setKranti] = useState('');
    const [til, setTil] = useState('');
    
    // State for Ana symbol conversion
    const [anaForSymbol, setAnaForSymbol] = useState('1');

    // Conversion rates with Til as the base unit
    const conversionRates = {
        ANA_IN_TIL: 20 * 4 * 3 * 20, // 4800
        GONDA_IN_TIL: 4 * 3 * 20,     // 240
        KORA_IN_TIL: 3 * 20,          // 60
        KRANTI_IN_TIL: 20,            // 20
        TOTAL_TIL_IN_16_ANA: 16 * 20 * 4 * 3 * 20 // 76800
    };
    
    const anaSymbols = {
        1: '/', 2: '৵', 3: '৶', 4: 'I', 5: 'I/', 6: 'I৵', 7: 'I৶', 8: 'II',
        9: 'II/', 10: 'II৵', 11: 'II৶', 12: '৸', 13: '৸/', 14: '৸৵', 15: '৸৶', 16: '১৲'
    };

    const calculationResult = useMemo(() => {
        const anaVal = parseInt(ana) || 0;
        const gondaVal = parseInt(gonda) || 0;
        const koraVal = parseInt(kora) || 0;
        const krantiVal = parseInt(kranti) || 0;
        const tilVal = parseInt(til) || 0;

        if (anaVal === 0 && gondaVal === 0 && koraVal === 0 && krantiVal === 0 && tilVal === 0) return null;

        const totalTil = (anaVal * conversionRates.ANA_IN_TIL) +
                         (gondaVal * conversionRates.GONDA_IN_TIL) +
                         (koraVal * conversionRates.KORA_IN_TIL) +
                         (krantiVal * conversionRates.KRANTI_IN_TIL) +
                         tilVal;
        
        const decimalValue = totalTil / conversionRates.TOTAL_TIL_IN_16_ANA;
        const shotokValue = decimalValue * 100; // Assume 16 Ana = 100 Shotok

        // Helper to format numbers without unnecessary trailing zeros
        const formatNumber = (num: number, precision: number) => parseFloat(num.toFixed(precision)).toString();

        return {
            shotok: formatNumber(shotokValue, 4),
            decimal: formatNumber(decimalValue, 8),
            totalTil: totalTil,
        };
    }, [ana, gonda, kora, kranti, til, conversionRates]);

    const anaSymbolResult = useMemo(() => {
        const anaNum = parseInt(anaForSymbol);
        if (anaNum >= 1 && anaNum <= 16) {
            return anaSymbols[anaNum as keyof typeof anaSymbols];
        }
        return 'N/A';
    }, [anaForSymbol, anaSymbols]);
    
    const InputField = ({ label, value, onChange }: { label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }) => (
        <div>
            <label className="block text-sm font-medium text-gray-700">{label}</label>
            <input 
                type="number" 
                value={value} 
                onChange={onChange} 
                placeholder="0" 
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" 
            />
        </div>
    );

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">ঐতিহ্যবাহী আনা-কড়া-গন্ডা হিসাব</h1>
            <p className="text-gray-600 mb-8">জমির অংশ থেকে মোট জমির পরিমাণ শতকে বের করুন।</p>
            
            <div className="space-y-8">
                {/* Main Calculator */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">জমির অংশ লিখুন</h2>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        <InputField label="আনা" value={ana} onChange={e => setAna(e.target.value)} />
                        <InputField label="গন্ডা" value={gonda} onChange={e => setGonda(e.target.value)} />
                        <InputField label="কড়া" value={kora} onChange={e => setKora(e.target.value)} />
                        <InputField label="ক্রান্তি" value={kranti} onChange={e => setKranti(e.target.value)} />
                        <InputField label="তিল" value={til} onChange={e => setTil(e.target.value)} />
                    </div>

                    <div className="mt-6 pt-6 border-t">
                        <h2 className="text-xl font-semibold text-gray-800">ফলাফল</h2>
                        {calculationResult ? (
                            <div className="mt-4 space-y-4">
                                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg">
                                    <p className="text-sm font-medium text-emerald-800">মোট জমির পরিমাণ</p>
                                    <p className="text-3xl font-bold text-emerald-600">{calculationResult.shotok} শতক</p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-gray-100 p-4 rounded-lg">
                                        <p className="text-sm font-medium text-gray-600">দশমিক অংশ</p>
                                        <p className="text-xl font-bold text-gray-800">{calculationResult.decimal}</p>
                                    </div>
                                    <div className="bg-gray-100 p-4 rounded-lg">
                                        <p className="text-sm font-medium text-gray-600">মোট তিল</p>
                                        <p className="text-xl font-bold text-gray-800">{calculationResult.totalTil}</p>
                                    </div>
                                </div>
                            </div>
                        ) : <p className="text-gray-500 mt-4">জমির অংশের পরিমাণ লিখুন</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Ana Symbols */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                         <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">আনার চিহ্ন</h2>
                         <div className="flex flex-col sm:flex-row items-center gap-4">
                            <div className="w-full sm:w-auto flex-1">
                                 <label htmlFor="ana-symbol-input" className="block text-sm font-medium text-gray-700">আনার পরিমাণ (1-16)</label>
                                 <input id="ana-symbol-input" type="number" min="1" max="16" value={anaForSymbol} onChange={e => setAnaForSymbol(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                            </div>
                            <div className="text-2xl font-bold text-gray-500 hidden sm:block">&rarr;</div>
                            <div className="w-full sm:w-auto flex-1 text-center bg-gray-100 p-4 rounded-md">
                                <p className="text-sm text-gray-600">চিহ্ন</p>
                                <p className="text-4xl font-mono text-emerald-700 h-[48px] flex items-center justify-center">{anaSymbolResult}</p>
                            </div>
                         </div>
                    </div>

                    {/* Conversion Rules */}
                    <div className="bg-gray-50 p-6 rounded-xl border">
                        <h2 className="text-xl font-semibold text-gray-800 mb-3">হিসাবের নিয়মাবলী</h2>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                            <li className="font-semibold text-emerald-700">সম্পূর্ণ অংশ (১৬ আনা) = ১০০ শতক (এই নীতিতে শতক হিসাব করা হয়েছে)</li>
                            <li>১৬ আনা = ১ (সম্পূর্ণ অংশ)</li>
                            <li>১ আনা = ২০ গন্ডা</li>
                            <li>১ গন্ডা = ৪ কড়া</li>
                            <li>১ কড়া = ৩ ক্রান্তি</li>
                            <li>১ ক্রান্তি = ২০ তিল</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TraditionalConverter;