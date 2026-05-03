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
const targetReturn = document.getElementById('target-return');
const investmentCount = document.getElementById('investment-count');
const calculateBtn = document.getElementById('calculate-btn');
const resultDiv = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
    const p = parseFloat(initialInvestment.value);
    const rate = parseFloat(targetReturn.value) / 100;
    const count = parseInt(investmentCount.value);

    if (isNaN(p) || isNaN(rate) || isNaN(count) || p < 0 || rate < 0 || count <= 0) {
        resultDiv.innerHTML = '<p class="error">유효한 숫자를 입력해주세요.</p>';
        return;
    }

    let table = `
        <h3>계산 결과</h3>
        <div style="overflow-x: auto;">
            <table>
                <thead>
                    <tr>
                        <th>회차</th>
                        <th>회당 수익</th>
                        <th>누적 자산</th>
                        <th>총 수익률 (%)</th>
                    </tr>
                </thead>
                <tbody>
    `;

    let currentValue = p;

    for (let i = 1; i <= count; i++) {
        const profit = currentValue * rate;
        currentValue += profit;
        const totalProfitRate = ((currentValue - p) / p) * 100;

        table += `
            <tr>
                <td>${i}회차</td>
                <td>${Math.round(profit).toLocaleString('ko-KR')}원</td>
                <td>${Math.round(currentValue).toLocaleString('ko-KR')}원</td>
                <td>${totalProfitRate.toFixed(2)}%</td>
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
