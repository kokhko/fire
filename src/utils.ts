import { AssetData, CalculationResult, EarlyRetirementResult } from "./types";

const CURRENT_YEAR = 2026;

export function calculateEarlyRetirement(data: AssetData): EarlyRetirementResult {
  const currentAge = data.currentAge;
  const joinYear = data.joinYear;
  const birthYear = data.birthYear;
  
  const serviceYears = CURRENT_YEAR - joinYear;
  const age = CURRENT_YEAR - birthYear;
  
  let eligibleAge = 50;
  let eligibleService = 15;
  let conditionDescription = "";

  switch (data.companyType) {
    case "corporation":
      eligibleAge = 45;
      eligibleService = 10;
      conditionDescription = "만 45세 이상 및 근속 10년 이상";
      break;
    case "medium":
      eligibleAge = 50;
      eligibleService = 15;
      conditionDescription = "만 50세 이상 및 근속 15년 이상";
      break;
    case "public":
      eligibleAge = 55;
      eligibleService = 20;
      conditionDescription = "정년 10년 이전 명예퇴직 (만 55세 이상, 근속 20년 이상)";
      break;
    case "custom":
    default:
      eligibleAge = 50;
      eligibleService = 15;
      conditionDescription = "일반 선발 기준 (만 50세 이상 및 근속 15년 이상)";
      break;
  }

  const matchesAge = currentAge >= eligibleAge;
  const matchesService = serviceYears >= eligibleService;
  const isEligibleNow = matchesAge && matchesService;

  let remainingYearsAge = Math.max(0, eligibleAge - currentAge);
  let remainingYearsService = Math.max(0, eligibleService - serviceYears);
  let remainingYears = Math.max(remainingYearsAge, remainingYearsService);
  
  let eligibleYear = CURRENT_YEAR + remainingYears;

  return {
    isEligibleNow,
    eligibleYear,
    remainingYears,
    conditionDescription
  };
}

export function runRetirementSimulation(data: AssetData): CalculationResult {
  const earlyRetirement = calculateEarlyRetirement(data);
  const birthYear = CURRENT_YEAR - data.currentAge;

  const wealthProgression: { age: number; year: number; assets: number; isRetired: boolean }[] = [];
  let currentAssets = data.currentAssets;
  
  const annualSavings = data.monthlySavings * 12;
  const annualExpensesPre = data.monthlyExpensesPre * 12;
  const annualExpensesPost = data.monthlyExpensesPost * 12;
  const returnMultiplier = 1 + data.expectedReturnRate / 100;
  const inflationMultiplier = 1 + data.inflationRate / 100;

  let postExpensesReal = annualExpensesPost;

  for (let age = data.currentAge; age <= 95; age++) {
    const year = birthYear + age;
    const isRetired = age >= data.targetRetirementAge;

    currentAssets = currentAssets * returnMultiplier;

    if (!isRetired) {
      const annualIncome = data.salary * 12;
      const netSavings = annualSavings + (annualIncome - annualSavings - annualExpensesPre);
      currentAssets += Math.max(0, netSavings);
    } else {
      currentAssets -= postExpensesReal;
      postExpensesReal = postExpensesReal * inflationMultiplier;
    }

    wealthProgression.push({
      age,
      year,
      assets: Math.max(0, Math.round(currentAssets)),
      isRetired
    });

    if (currentAssets < 0) {
      currentAssets = 0;
    }
  }

  const isFeasible = wealthProgression.find(p => p.age === 85)?.assets ? wealthProgression.find(p => p.age === 85)!.assets > 0 : false;

  let retirementPossibleAge = data.currentAge;
  for (let testRetirementAge = data.currentAge; testRetirementAge <= 90; testRetirementAge++) {
    let testAssets = data.currentAssets;
    let testPostExpenses = annualExpensesPost;
    let failed = false;

    for (let age = data.currentAge; age <= 95; age++) {
      testAssets = testAssets * returnMultiplier;
      const isRetired = age >= testRetirementAge;

      if (!isRetired) {
        const annualIncome = data.salary * 12;
        const netSavings = annualSavings + (annualIncome - annualSavings - annualExpensesPre);
        testAssets += Math.max(0, netSavings);
      } else {
        testAssets -= testPostExpenses;
        testPostExpenses = testPostExpenses * inflationMultiplier;
      }

      if (testAssets < 0) {
        failed = true;
        break;
      }
    }

    if (!failed) {
      retirementPossibleAge = testRetirementAge;
      break;
    }
    
    if (testRetirementAge === 90) {
      retirementPossibleAge = 90;
    }
  }

  const netRealReturn = Math.max(1, (data.expectedReturnRate - data.inflationRate));
  const multiFactorValue = Math.min(30, Math.max(15, 100 / netRealReturn));
  const requiredAssetsToSustain = Math.round(annualExpensesPost * multiFactorValue);

  const retirementDate = `${birthYear + retirementPossibleAge}년 ${birthYear + retirementPossibleAge === CURRENT_YEAR ? "현 시점 가능" : "가능"}`;

  return {
    retirementDate,
    retirementPossibleAge,
    wealthProgression,
    isFeasible,
    requiredAssetsToSustain,
    earlyRetirement
  };
}

export const getDefaultAssetData = (): AssetData => ({
  currentAge: 35,
  salary: 4200000, 
  monthlySavings: 1800000,
  currentAssets: 120000000,
  targetRetirementAge: 55,
  monthlyExpensesPost: 2500000,
  monthlyExpensesPre: 2000000,
  expectedReturnRate: 5.0,
  inflationRate: 2.5,
  joinYear: 2018,
  birthYear: 1991,
  companyType: "corporation",
});