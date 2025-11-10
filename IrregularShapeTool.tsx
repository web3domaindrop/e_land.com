import React, { useState, useMemo } from 'react';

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

const calculateTriangleArea = (a: number, b: number, c: number): number | null => {
    if (a + b <= c || a + c <= b || b + c <= a) {
        return null; 
    }
    const s = (a + b + c) / 2;
    const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    return area;
};

const IrregularShapeTool: React.FC = () => {
    const [sides, setSides] = useState({ s1: '', s2: '', s3: '', s4: '', d1: '' });
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSides(prev => ({ ...prev, [name]: value }));
        setError(null);
    };

    const calculationResults = useMemo(() => {
        const { s1, s2, s3, s4, d1 } = sides;
        const side1 = parseFloat(s1);
        const side2 = parseFloat(s2);
        const side3 = parseFloat(s3);
        const side4 = parseFloat(s4);
        const diagonal1 = parseFloat(d1);

        if ([side1, side2, side3, side4, diagonal1].some(val => isNaN(val) || val <= 0)) {
            return null;
        }
        
        const area1 = calculateTriangleArea(side1, side2, diagonal1);
        const area2 = calculateTriangleArea(side3, side4, diagonal1);

        if (area1 === null || area2 === null) {
            setError('অবৈধ ত্রিভুজ। বাহু ও কর্ণের দৈর্ঘ্য দিয়ে ত্রিভুজ গঠন করা সম্ভব নয়।');
            return null;
        }

        setError(null);
        const totalAreaSqft = area1 + area2;

        const calculatedValues = {
            sqft: parseFloat(totalAreaSqft.toFixed(3)).toString(),
            shotok: parseFloat((totalAreaSqft / CONVERSION_RATES.shotok).toFixed(3)).toString(),
            katha: parseFloat((totalAreaSqft / CONVERSION_RATES.katha).toFixed(3)).toString(),
            bigha: parseFloat((totalAreaSqft / CONVERSION_RATES.bigha).toFixed(3)).toString(),
            acre: parseFloat((totalAreaSqft / CONVERSION_RATES.acre).toFixed(3)).toString(),
        };

        return calculatedValues;

    }, [sides]);
    
    const InputField = ({ name, label, value, onChange }: { name: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
        <div>
            <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
            <input
                type="number"
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="দৈর্ঘ্য (ফুট)"
            />
        </div>
    );

    return (
        <div className="w-full max-w-4xl mx-auto">
             <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-800 p-4 rounded-r-lg mb-6">
                <h4 className="font-bold">নির্দেশনা</h4>
                <p className="text-sm">জমির চারটি বাহু (সীমানা) এবং যেকোনো একটি কর্ণ বরাবর দৈর্ঘ্য মেপে নিচের ঘরগুলোতে ফুট এককে লিখুন।</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg border">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">জমির বাহু ও কর্ণের মাপ দিন (ফুট)</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <InputField name="s1" label="প্রথম বাহু" value={sides.s1} onChange={handleInputChange} />
                        <InputField name="s2" label="দ্বিতীয় বাহু" value={sides.s2} onChange={handleInputChange} />
                        <InputField name="s3" label="তৃতীয় বাহু" value={sides.s3} onChange={handleInputChange} />
                        <InputField name="s4" label="চতুর্থ বাহু" value={sides.s4} onChange={handleInputChange} />
                        <div className="col-span-2">
                             <InputField name="d1" label="কর্ণ (Diagonal)" value={sides.d1} onChange={handleInputChange} />
                        </div>
                    </div>
                </div>
                <div className="bg-emerald-50 p-6 rounded-lg border border-emerald-200">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">ফলাফল</h3>
                    {error && (
                         <div className="flex items-center justify-center h-full text-red-600 bg-red-50 p-4 rounded-md">
                            {error}
                        </div>
                    )}
                    {!error && calculationResults ? (
                        <div className="space-y-2">
                            {units.map(unit => (
                                <div key={unit.key} className="flex justify-between items-center bg-white p-3 rounded-md">
                                    <span className="font-medium text-gray-600">{unit.label}:</span>
                                    <span className="font-bold text-lg text-emerald-600">{calculationResults[unit.key as keyof typeof calculationResults]}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        !error && (
                            <div className="flex items-center justify-center h-full text-gray-500">
                                বাহু ও কর্ণের মাপ লিখুন
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
};

export default IrregularShapeTool;