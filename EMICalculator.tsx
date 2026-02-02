
import React, { useState } from 'react';

const EMICalculator: React.FC = () => {
  const [loan, setLoan] = useState('100000');
  const [interest, setInterest] = useState('8.5');
  const [tenure, setTenure] = useState('12');

  const calculateEMI = () => {
    const P = parseFloat(loan);
    const R = parseFloat(interest) / 12 / 100;
    const N = parseFloat(tenure);
    
    if (isNaN(P) || isNaN(R) || isNaN(N) || R === 0) return 0;
    
    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    return Math.round(emi);
  };

  const emi = calculateEMI();
  const totalPayable = emi * parseFloat(tenure);
  const totalInterest = totalPayable - parseFloat(loan);

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Loan Amount</label>
          <input
            type="number"
            value={loan}
            onChange={(e) => setLoan(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold focus:outline-none rgb-animate"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Interest Rate (%)</label>
          <input
            type="number"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold focus:outline-none rgb-animate"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tenure (Months)</label>
          <input
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold focus:outline-none rgb-animate"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="bg-violet-600 text-white p-6 rounded-3xl shadow-lg text-center rgb-animate">
          <p className="text-violet-200 text-xs font-bold uppercase mb-1">Monthly EMI</p>
          <h2 className="text-4xl font-black">₹{emi.toLocaleString()}</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-2xl rgb-animate">
            <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Total Interest</p>
            <p className="font-bold text-slate-900 dark:text-white">₹{totalInterest.toLocaleString()}</p>
          </div>
          <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-2xl rgb-animate">
            <p className="text-slate-500 text-[10px] font-bold uppercase mb-1">Total Payable</p>
            <p className="font-bold text-slate-900 dark:text-white">₹{totalPayable.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EMICalculator;
