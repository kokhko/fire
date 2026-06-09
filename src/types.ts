export interface AssetData {
  currentAge: number;
  salary: number;
  monthlySavings: number;
  currentAssets: number;
  targetRetirementAge: number;
  monthlyExpensesPost: number;
  monthlyExpensesPre: number;
  expectedReturnRate: number;
  inflationRate: number;
  joinYear: number;
  birthYear: number;
  companyType: string;
}

export interface EarlyRetirementResult {
  isEligibleNow: boolean;
  eligibleYear: number;
  remainingYears: number;
  conditionDescription: string;
}

export interface CalculationResult {
  retirementDate: string;
  retirementPossibleAge: number;
  wealthProgression: {
    age: number;
    year: number;
    assets: number;
    isRetired: boolean;
  }[];
  isFeasible: boolean;
  requiredAssetsToSustain: number;
  earlyRetirement: EarlyRetirementResult;
}

export interface GeminiTipResponse {
  tips: {
    title: string;
    description: string;
    impact: string;
  }[];
  summary: string;
}