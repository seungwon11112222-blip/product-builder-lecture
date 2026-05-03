const initialInvestment = document.getElementById('initial-investment');
const annualReturn = document.getElementById('annual-return');
const investmentPeriod = document.getElementById('investment-period');
const calculateBtn = document.getElementById('calculate-btn');
const resultDiv = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
    const p = parseFloat(initialInvestment.value);
    const annualRate = parseFloat(annualReturn.value) / 100;
    const days = parseInt(investmentPeriod.value);

    if (isNaN(p) || isNaN(annualRate) || isNaN(days) || p < 0 || annualRate < 0 || days <= 0) {
        resultDiv.innerHTML = '<p class="error">유효한 숫자를 입력해주세요.</p>';
        return;
    }

    const dailyRate = Math.pow((1 + annualRate), 1 / 365) - 1;

    let table = `
        <h3>계산 결과</h3>
        <table>
            <thead>
                <tr>
                    <th>일자</th>
                    <th>일일 수익</th>
                    <th>누적 수익</th>
                    <th>수익률 (%)</th>
                </tr>
            </thead>
            <tbody>
    `;

    let currentValue = p;
    let totalInterest = 0;

    for (let i = 1; i <= days; i++) {
        const interest = currentValue * dailyRate;
        currentValue += interest;
        totalInterest += interest;
        const rateOfReturn = (totalInterest / p) * 100;

        table += `
            <tr>
                <td>${i}</td>
                <td>${interest.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}원</td>
                <td>${totalInterest.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}원</td>
                <td>${rateOfReturn.toFixed(2)}%</td>
            </tr>
        `;
    }

    table += `
            </tbody>
        </table>
        <h4>최종 자산: ${currentValue.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}원</h4>
    `;

    resultDiv.innerHTML = table;
});
