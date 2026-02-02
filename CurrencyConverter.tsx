
import React, { useState } from 'react';
import { RefreshCcw } from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar', rate: 1, symbol: '$' },
  { code: 'EUR', name: 'Euro', rate: 0.92, symbol: '€' },
  { code: 'GBP', name: 'British Pound', rate: 0.79, symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', rate: 151.34, symbol: '¥' },
  { code: 'INR', name: 'Indian Rupee', rate: 83.33, symbol: '₹' },
  { code: 'AUD', name: 'Australian Dollar', rate: 1.52, symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', rate: 1.35, symbol: 'C$' },
];

const CurrencyConverter: React.FC = () => {
  const [amount, setAmount] = useState('100');
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(1);

  const calculate = () => {
    const val = parseFloat(amount);
    if (isNaN(val)) return '0.00';
    const inUSD = val / CURRENCIES[fromIdx].rate;
    return (inUSD * CURRENCIES[toIdx].rate).toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-500 uppercase">Amount</label>
            <div className="relative">
               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                 {CURRENCIES[fromIdx].symbol}
               </span>
               <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-4 text-xl font-bold focus:outline-none rgb-animate"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase">From</label>
              <select
                value={fromIdx}
                onChange={(e) => setFromIdx(parseInt(e.target.value))}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-3 font-semibold focus:outline-none rgb-animate"
              >
                {CURRENCIES.map((c, i) => <option key={c.code} value={i}>{c.code} - {c.name}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500 uppercase">To</label>
              <select
                value={toIdx}
                onChange={(e) => setToIdx(parseInt(e.target.value))}
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-3 font-semibold focus:outline-none rgb-animate"
              >
                {CURRENCIES.map((c, i) => <option key={c.code} value={i}>{c.code} - {c.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-500 text-sm mb-1">Converted Amount</p>
          <h2 className="text-4xl font-black text-amber-500">
            {CURRENCIES[toIdx].symbol} {calculate()}
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-slate-200 dark:bg-slate-800 rounded-full text-[10px] text-slate-500">
            <RefreshCcw className="w-3 h-3" /> Rates updated recently
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
