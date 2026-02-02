
import React, { useState } from 'react';

const AgeCalculator: React.FC = () => {
  const [dob, setDob] = useState('');
  const [today, setToday] = useState(new Date().toISOString().split('T')[0]);

  const calculateAge = () => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const todayDate = new Date(today);

    let years = todayDate.getFullYear() - birthDate.getFullYear();
    let months = todayDate.getMonth() - birthDate.getMonth();
    let days = todayDate.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      days += new Date(todayDate.getFullYear(), todayDate.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    return { years, months, days };
  };

  const age = calculateAge();

  return (
    <div className="space-y-6">
      <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 font-semibold focus:outline-none rgb-animate"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 uppercase">Current Date</label>
          <input
            type="date"
            value={today}
            onChange={(e) => setToday(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-4 font-semibold focus:outline-none rgb-animate"
          />
        </div>
      </div>

      {age && (
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-rose-500 text-white p-4 rounded-3xl text-center shadow-lg rgb-animate">
            <span className="text-2xl font-black block">{age.years}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest">Years</span>
          </div>
          <div className="bg-rose-500 text-white p-4 rounded-3xl text-center shadow-lg rgb-animate">
            <span className="text-2xl font-black block">{age.months}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest">Months</span>
          </div>
          <div className="bg-rose-500 text-white p-4 rounded-3xl text-center shadow-lg rgb-animate">
            <span className="text-2xl font-black block">{age.days}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest">Days</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgeCalculator;
