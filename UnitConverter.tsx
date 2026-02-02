
import React, { useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';

const UNIT_DATA = [
  {
    category: 'Length',
    units: [
      { name: 'Meter', factor: 1 },
      { name: 'Kilometer', factor: 1000 },
      { name: 'Mile', factor: 1609.34 },
      { name: 'Feet', factor: 0.3048 },
      { name: 'Inch', factor: 0.0254 }
    ]
  },
  {
    category: 'Weight',
    units: [
      { name: 'Kilogram', factor: 1 },
      { name: 'Gram', factor: 0.001 },
      { name: 'Pound', factor: 0.453592 },
      { name: 'Ounce', factor: 0.0283495 }
    ]
  },
  {
    category: 'Temperature',
    isSpecial: true, // Temp requires formula, not just factor
    units: [
      { name: 'Celsius' },
      { name: 'Fahrenheit' },
      { name: 'Kelvin' }
    ]
  }
];

const UnitConverter: React.FC = () => {
  const [catIndex, setCatIndex] = useState(0);
  const [val1, setVal1] = useState('1');
  const [val2, setVal2] = useState('');
  const [unit1, setUnit1] = useState(0);
  const [unit2, setUnit2] = useState(1);

  const currentCat = UNIT_DATA[catIndex];

  const convert = (value: string, fromIndex: number, toIndex: number, reverse: boolean = false) => {
    const num = parseFloat(value);
    if (isNaN(num)) return '';

    if (currentCat.isSpecial) {
      // Temperature logic
      const u1 = currentCat.units[fromIndex].name;
      const u2 = currentCat.units[toIndex].name;
      
      let celsius = num;
      if (u1 === 'Fahrenheit') celsius = (num - 32) * 5/9;
      if (u1 === 'Kelvin') celsius = num - 273.15;

      let result = celsius;
      if (u2 === 'Fahrenheit') result = (celsius * 9/5) + 32;
      if (u2 === 'Kelvin') result = celsius + 273.15;

      return result.toFixed(2);
    } else {
      const f1 = (currentCat.units[fromIndex] as any).factor as number;
      const f2 = (currentCat.units[toIndex] as any).factor as number;
      return ((num * f1) / f2).toFixed(4).replace(/\.?0+$/, "");
    }
  };

  const handleVal1Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVal1(e.target.value);
    setVal2(convert(e.target.value, unit1, unit2));
  };

  const swap = () => {
    const tempUnit = unit1;
    setUnit1(unit2);
    setUnit2(tempUnit);
    setVal2(convert(val1, unit2, unit1));
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {UNIT_DATA.map((cat, i) => (
          <button
            key={cat.category}
            onClick={() => {
              setCatIndex(i);
              setUnit1(0);
              setUnit2(1);
              setVal2(convert(val1, 0, 1));
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors rgb-animate ${
              catIndex === i ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">From</label>
          <div className="flex gap-3">
            <input
              type="number"
              value={val1}
              onChange={handleVal1Change}
              className="flex-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-semibold rgb-animate"
            />
            <select
              value={unit1}
              onChange={(e) => {
                const idx = parseInt(e.target.value);
                setUnit1(idx);
                setVal2(convert(val1, idx, unit2));
              }}
              className="w-1/3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2 focus:outline-none font-medium rgb-animate"
            >
              {currentCat.units.map((u, i) => <option key={i} value={i}>{u.name}</option>)}
            </select>
          </div>
        </div>

        <div className="flex justify-center -my-3">
          <button 
            onClick={swap}
            className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all z-10 rgb-animate"
          >
            <ArrowRightLeft className="w-5 h-5 rotate-90" />
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">To</label>
          <div className="flex gap-3">
            <input
              type="text"
              readOnly
              value={val2 || convert(val1, unit1, unit2)}
              className="flex-1 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:outline-none font-semibold text-indigo-600 dark:text-indigo-400 rgb-animate"
            />
            <select
              value={unit2}
              onChange={(e) => {
                const idx = parseInt(e.target.value);
                setUnit2(idx);
                setVal2(convert(val1, unit1, idx));
              }}
              className="w-1/3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2 focus:outline-none font-medium rgb-animate"
            >
              {currentCat.units.map((u, i) => <option key={i} value={i}>{u.name}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
