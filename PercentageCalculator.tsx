
import React, { useState } from 'react';

const PercentageCalculator: React.FC = () => {
  const [val, setVal] = useState('100');
  const [perc, setPerc] = useState('10');

  const getResult = () => {
    const v = parseFloat(val);
    const p = parseFloat(perc);
    if (isNaN(v) || isNaN(p)) return { base: 0, increase: 0, decrease: 0 };
    const amt = (v * p) / 100;
    return {
      amt: amt.toFixed(2),
      inc: (v + amt).toFixed(2),
      dec: (v - amt).toFixed(2)
    };
  };

  const results = getResult();

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">Value</label>
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 text-xl font-bold focus:outline-none rgb-animate"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">Percentage (%)</label>
          <input
            type="number"
            value={perc}
            onChange={(e) => setPerc(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 text-xl font-bold focus:outline-none rgb-animate"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="bg-orange-100 dark:bg-orange-950/30 p-4 rounded-2xl flex justify-between items-center border border-orange-200 dark:border-orange-900 rgb-animate">
           <span className="text-orange-700 dark:text-orange-400 font-bold">{perc}% of {val}</span>
           <span className="text-xl font-black text-orange-600 dark:text-orange-300">{results.amt}</span>
        </div>
        <div className="bg-emerald-100 dark:bg-emerald-950/30 p-4 rounded-2xl flex justify-between items-center border border-emerald-200 dark:border-emerald-900 rgb-animate">
           <span className="text-emerald-700 dark:text-emerald-400 font-bold">Increase (+)</span>
           <span className="text-xl font-black text-emerald-600 dark:text-emerald-300">{results.inc}</span>
        </div>
        <div className="bg-rose-100 dark:bg-rose-950/30 p-4 rounded-2xl flex justify-between items-center border border-rose-200 dark:border-rose-900 rgb-animate">
           <span className="text-rose-700 dark:text-rose-400 font-bold">Decrease (-)</span>
           <span className="text-xl font-black text-rose-600 dark:text-rose-300">{results.dec}</span>
        </div>
      </div>
    </div>
  );
};

export default PercentageCalculator;
