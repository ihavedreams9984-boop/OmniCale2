
import React from 'react';
import { 
  Calculator, 
  FlaskConical, 
  Ruler, 
  DollarSign, 
  Calendar, 
  User, 
  Percent, 
  Clock, 
  GraduationCap,
  Scale
} from 'lucide-react';
import { CalculatorInfo } from './types';

export const CALCULATORS: CalculatorInfo[] = [
  { id: 'basic', name: 'Basic', icon: 'Calculator', description: 'Simple math operations', color: 'bg-blue-500' },
  { id: 'scientific', name: 'Scientific', icon: 'FlaskConical', description: 'Advanced functions', color: 'bg-indigo-500' },
  { id: 'unit', name: 'Unit', icon: 'Ruler', description: 'Length, weight, etc.', color: 'bg-emerald-500' },
  { id: 'currency', name: 'Currency', icon: 'DollarSign', description: 'Real-time exchange', color: 'bg-amber-500' },
  { id: 'age', name: 'Age', icon: 'Calendar', description: 'Date of birth calculator', color: 'bg-rose-500' },
  { id: 'bmi', name: 'BMI', icon: 'Scale', description: 'Health & fitness index', color: 'bg-cyan-500' },
  { id: 'emi', name: 'Loan/EMI', icon: 'User', description: 'Finance & installments', color: 'bg-violet-500' },
  { id: 'percentage', name: 'Percentage', icon: 'Percent', description: 'Tax, discount, increase', color: 'bg-orange-500' },
  { id: 'datetime', name: 'Date/Time', icon: 'Clock', description: 'Days between dates', color: 'bg-teal-500' },
  { id: 'gpa', name: 'GPA', icon: 'GraduationCap', description: 'Academic performance', color: 'bg-pink-500' },
];

export const ICON_MAP: Record<string, any> = {
  Calculator, FlaskConical, Ruler, DollarSign, Calendar, Scale, User, Percent, Clock, GraduationCap
};
