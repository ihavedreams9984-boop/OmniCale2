
export type CalculatorType = 
  | 'basic'
  | 'scientific'
  | 'unit'
  | 'currency'
  | 'age'
  | 'bmi'
  | 'emi'
  | 'percentage'
  | 'datetime'
  | 'gpa';

export interface CalculatorInfo {
  id: CalculatorType;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface UnitCategory {
  name: string;
  units: { name: string; factor: number; offset?: number }[];
}

export interface Currency {
  code: string;
  name: string;
  rate: number; // Against USD
  symbol: string;
}
