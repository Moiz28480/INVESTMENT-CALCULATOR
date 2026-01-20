import { calculateInvestmentResults, formatter } from "../util/investment";

export default function ResultOutput({ input }) {
  const results = calculateInvestmentResults(input);

  return (
      <table id="result">
        <thead>
          <tr>
            <th>Year</th>
            <th>Investment Value</th>
            <th>Interest (Year)</th>
            <th>Total Interest</th>
            <th>Invested Capital</th>
          </tr>
        </thead>
        <tbody>
          {results.map((yearData) => {
            const totalInterest = yearData.valueEndOfYear - input.initialInvestment - (yearData.year * yearData.annualInvestment);
            const investedCapital = input.initialInvestment + (yearData.year * yearData.annualInvestment);

            return (
              <tr key={yearData.year}>
                <td>{yearData.year}</td>
                <td>{formatter.format(yearData.valueEndOfYear)}</td>
                <td>{formatter.format(yearData.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(investedCapital)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
  );
}
