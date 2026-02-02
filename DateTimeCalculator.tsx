
import React, { useState } from 'react';

const DateTimeCalculator: React.FC = () => {
  const [date1, setDate1] = useState(new Date().toISOString().split('T')[0]);
  const [date2, setDate2] = useState(new Date().toISOString().split('T')[0]);

  const calculateDiff = () => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const diff = calculateDiff();

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">Start Date</label>
          <input
            type="date"
            value={date1}
            onChange={(e) => setDate1(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 font-semibold focus:outline-none rgb-animate"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">End Date</label>
          <input
            type="date"
            value={date2}
            onChange={(e) => setDate2(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 font-semibold focus:outline-none rgb-animate"
          />
        </div>
      </div>

      <div className="bg-teal-600 text-white p-8 rounded-3xl shadow-xl text-center rgb-animate">
        <p className="text-teal-200 text-sm font-bold uppercase mb-2">Difference</p>
        <h2 className="text-5xl font-black mb-1">{diff}</h2>
        <p className="text-teal-100 font-bold uppercase tracking-widest text-xs">Days</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-2xl text-center rgb-animate">
          <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Weeks</p>
          <p className="font-bold text-slate-900 dark:text-white">{(diff / 7).toFixed(1)}</p>
        </div>
        <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-2xl text-center rgb-animate">
          <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Months (Avg)</p>
          <p className="font-bold text-slate-900 dark:text-white">{(diff / 30.44).toFixed(1)}</p>
        </div>
      </div>
    </div>
  );
};

export default DateTimeCalculator;
