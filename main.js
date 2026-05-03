// Theme logic
const body = document.body;
const themeToggle = document.getElementById('theme-toggle');

// Initialize theme
const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Calculation logic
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

    // Use simple daily rate for daily compounding visualization
    const dailyRate = annualRate / 365;

    let table = `
        <h3>계산 결과</h3>
        <div style="overflow-x: auto;">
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
                <td>${i}일차</td>
                <td>${Math.round(interest).toLocaleString('ko-KR')}원</td>
                <td>${Math.round(totalInterest).toLocaleString('ko-KR')}원</td>
                <td>${rateOfReturn.toFixed(2)}%</td>
            </tr>
        `;
    }

    table += `
                </tbody>
            </table>
        </div>
        <h4>최종 자산: ${Math.round(currentValue).toLocaleString('ko-KR')}원</h4>
    `;

    resultDiv.innerHTML = table;
});
