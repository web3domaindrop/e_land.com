import React, { useState, useRef } from 'react';

// Define the shape of a plot and the results
interface Plot {
  id: number;
  plotNumber: string;
  area: string;
}

interface Result {
  plotNumber: string;
  originalArea: number;
  userShare: number;
}

const ProRataCalculator: React.FC = () => {
    const [plots, setPlots] = useState<Plot[]>([{ id: Date.now(), plotNumber: '', area: '' }]);
    const [totalPurchasedArea, setTotalPurchasedArea] = useState('');
    const [results, setResults] = useState<Result[] | null>(null);
    const [totalPlotArea, setTotalPlotArea] = useState<number>(0);
    const [error, setError] = useState<string>('');
    const resultsRef = useRef<HTMLDivElement>(null);

    const handlePlotChange = (id: number, field: 'plotNumber' | 'area', value: string) => {
        setPlots(plots.map(plot => plot.id === id ? { ...plot, [field]: value } : plot));
        setError('');
        setResults(null);
    };

    const addPlot = () => {
        setPlots([...plots, { id: Date.now(), plotNumber: '', area: '' }]);
    };

    const removePlot = (id: number) => {
        setPlots(plots.filter(plot => plot.id !== id));
    };

    const handleCalculate = () => {
        setError('');
        setResults(null);

        const purchasedArea = parseFloat(totalPurchasedArea);
        if (isNaN(purchasedArea) || purchasedArea <= 0) {
            setError('অনুগ্রহ করে আপনার মোট কেনা জমির পরিমাণ সঠিকভাবে লিখুন।');
            return;
        }

        let currentTotalPlotArea = 0;
        const processedPlots = [];

        for (const plot of plots) {
            const area = parseFloat(plot.area);
            if (!plot.plotNumber.trim() || isNaN(area) || area <= 0) {
                setError(`দাগ নং ${plot.plotNumber || '(খালি)'} এর তথ্য সঠিকভাবে পূরণ করুন।`);
                return;
            }
            currentTotalPlotArea += area;
            processedPlots.push({ plotNumber: plot.plotNumber, area });
        }
        
        setTotalPlotArea(currentTotalPlotArea);

        if (purchasedArea > currentTotalPlotArea) {
            setError('আপনার কেনা জমির পরিমাণ মোট জমির পরিমাণের চেয়ে বেশি হতে পারে না।');
            return;
        }

        const calculatedResults = processedPlots.map(plot => ({
            plotNumber: plot.plotNumber,
            originalArea: plot.area,
            userShare: (purchasedArea * plot.area) / currentTotalPlotArea,
        }));

        setResults(calculatedResults);
        setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    };
    
    const handlePrint = () => {
      const printWindow = window.open('', '_blank');
      if (printWindow && resultsRef.current) {
        printWindow.document.write('<html><head><title>দাগভিত্তিক প্রো-রেটা হিসাব রিপোর্ট</title>');
        printWindow.document.write('<script src="https://cdn.tailwindcss.com"></script>'); // For styling
        printWindow.document.write('<style>body { font-family: sans-serif; margin: 20px; } table { width: 100%; border-collapse: collapse; } th, td { border: 1px solid #ddd; padding: 8px; text-align: left; } th { background-color: #f2f2f2; }</style>');
        printWindow.document.write('</head><body>');
        printWindow.document.write(resultsRef.current.innerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
      }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">দাগভিত্তিক প্রো-রেটা (আনুপাতিক) হিসাব</h1>
            <p className="text-gray-600 mb-8">একাধিক দাগে আপনার মোট কেনা জমির আনুপাতিক বণ্টন হিসাব করুন।</p>
            
            <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">জমির বিবরণ দিন</h2>
                {plots.map((plot, index) => (
                    <div key={plot.id} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end mb-4">
                        <div className="sm:col-span-1">
                            <label className="block text-sm font-medium text-gray-700">দাগ নম্বর</label>
                            <input type="text" value={plot.plotNumber} onChange={e => handlePlotChange(plot.id, 'plotNumber', e.target.value)} placeholder="যেমন, ১২৩" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                        </div>
                        <div className="sm:col-span-1">
                             <label className="block text-sm font-medium text-gray-700">ঐ দাগের মোট জমি (শতকে)</label>
                            <input type="number" value={plot.area} onChange={e => handlePlotChange(plot.id, 'area', e.target.value)} placeholder="যেমন, ৫০" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" />
                        </div>
                        {plots.length > 1 && (
                            <div className="sm:col-span-1">
                                <button onClick={() => removePlot(plot.id)} className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">মুছুন</button>
                            </div>
                        )}
                    </div>
                ))}
                <button onClick={addPlot} className="px-4 py-2 border border-dashed border-emerald-500 text-emerald-600 rounded-md hover:bg-emerald-50">+ দাগ যোগ করুন</button>

                <div className="mt-6 pt-6 border-t">
                    <label className="block text-lg font-medium text-gray-800">আপনার মোট কেনা জমির পরিমাণ (শতক)</label>
                    <input type="number" value={totalPurchasedArea} onChange={e => setTotalPurchasedArea(e.target.value)} placeholder="যেমন, ৩৫" className="mt-2 block w-full md:w-1/2 px-4 py-3 bg-white border border-gray-300 rounded-md shadow-sm text-xl" />
                </div>

                <div className="mt-6">
                    {error && <p className="text-red-600 bg-red-50 p-3 rounded-md">{error}</p>}
                    <button onClick={handleCalculate} className="w-full md:w-auto px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700">হিসাব করুন</button>
                </div>
            </div>

            {results && (
                <div ref={resultsRef} className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">ফলাফল</h2>
                            <p className="text-gray-600">মোট জমি: {totalPlotArea.toFixed(4)} শতক, কেনা জমি: {parseFloat(totalPurchasedArea).toFixed(4)} শতক</p>
                        </div>
                        <button onClick={handlePrint} className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">রিপোর্ট প্রিন্ট করুন</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">দাগ নম্বর</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">দাগের মোট জমি (শতক)</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">আপনার অংশ (শতক)</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {results.map(res => (
                                    <tr key={res.plotNumber}>
                                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{res.plotNumber}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-700">{res.originalArea.toFixed(4)}</td>
                                        <td className="px-6 py-4 whitespace-nowrap font-bold text-emerald-600">{res.userShare.toFixed(4)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProRataCalculator;