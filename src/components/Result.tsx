import type { AnnualData } from '../models/AnnualData';

interface ResultProps {
    annualData: AnnualData[];
}

const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

function Result({ annualData }: ResultProps) {
    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment value</th>
                    <th>Interest (year)</th>
                    <th>Total interest</th>
                    <th>Invested capital</th>
                </tr>
            </thead>
            <tbody>
                {annualData.map((v) => (
                    <tr key={v.year}>
                        <td>{v.year}</td>
                        <td>{formatter.format(v.valueEndOfYear)}</td>
                        <td>{formatter.format(v.interest)}</td>
                        <td>{formatter.format(v.totalInterest)}</td>
                        <td>{formatter.format(v.totalAmountInvested)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export { Result };
