
import React, { useState, useCallback } from 'react';

const UnitConverter: React.FC = () => {
    const CONVERSION_RATES = {
        sqft: 1,
        shotok: 435.6,
        katha: 720,
        bigha: 14400,
        acre: 43560,
    };

    const [values, setValues] = useState({
        sqft: '',
        shotok: '',
        katha: '',
        bigha: '',
        acre: '',
    });

    const handleConversion = useCallback((value: string, fromUnit: keyof typeof CONVERSION_RATES) => {
        const numericValue = parseFloat(value);
        if (isNaN(numericValue) || numericValue < 0) {
            setValues({ sqft: '', shotok: '', katha: '', bigha: '', acre: '' });
            return;
        }

        const valueInSqft = numericValue * CONVERSION_RATES[fromUnit];

        const newValues = {
            sqft: (valueInSqft / CONVERSION_RATES.sqft).toFixed(4),
            shotok: (valueInSqft / CONVERSION_RATES.shotok).toFixed(4),
            katha: (valueInSqft / CONVERSION_RATES.katha).toFixed(4),
            bigha: (valueInSqft / CONVERSION_RATES.bigha).toFixed(4),
            acre: (valueInSqft / CONVERSION_RATES.acre).toFixed(4),
        };
        
        // Avoid scientific notation for small numbers and remove trailing zeros
        Object.keys(newValues).forEach(key => {
            const k = key as keyof typeof newValues;
            let val = parseFloat(newValues[k]);
            if(val.toString().includes('e')) {
                 newValues[k] = val.toFixed(8);
            }
            newValues[k] = parseFloat(newValues[k]).toString();
        });
        
        setValues(newValues);

    }, [CONVERSION_RATES]);

    const createChangeHandler = (unit: keyof typeof CONVERSION_RATES) => (e: React.ChangeEvent<HTMLInputElement>) => {
        handleConversion(e.target.value, unit);
    };

    const units = [
        { key: 'sqft', label: 'স্কয়ার ফুট (Sqft)' },
        { key: 'shotok', label: 'শতক (Shotok)' },
        { key: 'katha', label: 'কাঠা (Katha)' },
        { key: 'bigha', label: 'বিঘা (Bigha)' },
        { key: 'acre', label: 'একর (Acre)' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">জমির একক রূপান্তরকারী</h1>
            <p className="text-gray-600 mb-8">যেকোনো একটি ঘরে মান লিখুন, বাকিগুলো স্বয়ংক্রিয়ভাবে পরিবর্তিত হবে।</p>

            <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {units.map(unitInfo => (
                         <div key={unitInfo.key}>
                            <label htmlFor={unitInfo.key} className="block text-sm font-medium text-gray-700">{unitInfo.label}</label>
                            <input
                                type="number"
                                id={unitInfo.key}
                                name={unitInfo.key}
                                value={values[unitInfo.key as keyof typeof values]}
                                onChange={createChangeHandler(unitInfo.key as keyof typeof CONVERSION_RATES)}
                                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500 text-lg"
                                placeholder="0.00"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default UnitConverter;
