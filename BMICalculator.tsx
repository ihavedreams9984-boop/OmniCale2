
import React, { useState } from 'react';

const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState('70');
  const [height, setHeight] = useState('170');
  const [isMetric, setIsMetric] = useState(true);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (isNaN(w) || isNaN(h) || h === 0) return 0;

    let bmi;
    if (isMetric) {
      bmi = w / ((h / 100) * (h / 100));
    } else {
      bmi = (w / (h * h)) * 703;
    }
    return bmi.toFixed(1);
  };

  const bmi = parseFloat(calculateBMI() as string);
  
  const getCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-500' };
    if (val < 25) return { label: 'Normal', color: 'text-emerald-500' };
    if (val < 30) return { label: 'Overweight', color: 'text-amber-500' };
    return { label: 'Obese', color: 'text-rose-500' };
  };

  const category = getCategory(bmi);

  return (
    <div className="space-y-6">
      <div className="flex bg-slate-100 dark:bg-slate-900 rounded-2xl p-1">
        <button 
          onClick={() => setIsMetric(true)}
          className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all rgb-animate ${isMetric ? 'bg-white dark:bg-slate-800 shadow-sm text-cyan-600' : 'text-slate-50'}`}
        >
          Metric (kg, cm)
        </button>
        <button 
          onClick={() => setIsMetric(false)}
          className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all rgb-animate ${!isMetric ? 'bg-white dark:bg-slate-800 shadow-sm text-cyan-600' : 'text-slate-500'}`}
        >
          Imperial (lb, in)
        </button>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase">Weight ({isMetric ? 'kg' : 'lb'})</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 text-xl font-bold focus:outline-none rgb-animate"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-500 uppercase">Height ({isMetric ? 'cm' : 'in'})</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 text-xl font-bold focus:outline-none rgb-animate"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-500 text-sm mb-1">Your BMI</p>
          <h2 className={`text-5xl font-black ${category.color}`}>
            {bmi || '0.0'}
          </h2>
          <p className={`mt-2 font-bold text-lg ${category.color}`}>
            {category.label}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;
