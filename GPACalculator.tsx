
import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface Course {
  id: string;
  grade: number;
  credits: number;
}

const GPACalculator: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', grade: 4.0, credits: 3 },
  ]);

  const addCourse = () => {
    setCourses([...courses, { id: Date.now().toString(), grade: 4.0, credits: 3 }]);
  };

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  const updateCourse = (id: string, field: 'grade' | 'credits', value: number) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    courses.forEach(c => {
      totalPoints += c.grade * c.credits;
      totalCredits += c.credits;
    });
    return totalCredits === 0 ? '0.00' : (totalPoints / totalCredits).toFixed(2);
  };

  const gpa = calculateGPA();

  return (
    <div className="space-y-6">
      <div className="bg-pink-600 text-white p-6 rounded-3xl shadow-lg text-center rgb-animate">
        <p className="text-pink-200 text-xs font-bold uppercase mb-1">Overall GPA</p>
        <h2 className="text-5xl font-black">{gpa}</h2>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-bold text-slate-500 uppercase text-xs">Course List</h3>
          <button 
            onClick={addCourse}
            className="flex items-center gap-1 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 px-4 py-2 rounded-xl text-xs font-bold transition-all rgb-animate"
          >
            <Plus className="w-4 h-4" /> Add Course
          </button>
        </div>

        <div className="space-y-3">
          {courses.map((course) => (
            <div key={course.id} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 transition-all">
              <div className="flex-1 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Grade</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="4"
                  value={course.grade}
                  onChange={(e) => updateCourse(course.id, 'grade', parseFloat(e.target.value))}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 font-bold focus:outline-none rgb-animate"
                />
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Credits</label>
                <input
                  type="number"
                  min="1"
                  value={course.credits}
                  onChange={(e) => updateCourse(course.id, 'credits', parseInt(e.target.value))}
                  className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 font-bold focus:outline-none rgb-animate"
                />
              </div>
              <button 
                onClick={() => removeCourse(course.id)}
                className="mt-4 p-3 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-full transition-colors rgb-animate"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GPACalculator;
