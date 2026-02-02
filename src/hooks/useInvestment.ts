import { useState } from 'react';
import type { CalculateInvestment } from '../models/CalculateInvestment';
import type { AnnualData } from '../models/AnnualData';

const useInvestment = (): {
    annualData: AnnualData[];
    setInvestmentConfig: (newSubConfig: Partial<CalculateInvestment>) => void;
    config: CalculateInvestment;
} => {
    const [config, setConfig] = useState<CalculateInvestment>({
        initialInvestment: 10_000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });

    const annualData: AnnualData[] = [];
    let investmentValue = config.initialInvestment;

    for (let i = 0; i < config.duration; i++) {
        const interestEarnedInYear =
            investmentValue * (config.expectedReturn / 100);
        investmentValue +=
            Number(interestEarnedInYear) + Number(config.annualInvestment);
        const year = i + 1;
        const totalInterest =
            investmentValue -
            config.annualInvestment * year -
            config.initialInvestment;
        const totalAmountInvested = investmentValue - totalInterest;
        annualData.push({
            year, // year identifier
            interest: interestEarnedInYear, // the amount of interest earned in this year
            valueEndOfYear: investmentValue, // investment value at end of year
            annualInvestment: config.annualInvestment, // investment added in this year
            totalInterest, // total interest earned till this year
            totalAmountInvested
        });
    }

    const setInvestmentConfig = (
        newSubConfig: Partial<CalculateInvestment>,
    ) => {
        setConfig({
            ...config,
            ...newSubConfig,
        });
    };

    return { annualData, setInvestmentConfig, config };
};

export default useInvestment;
