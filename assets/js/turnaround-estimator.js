/**
 * Turnaround Estimator Logic
 */

document.addEventListener('DOMContentLoaded', function() {
    const serviceSelect = document.getElementById('estimator-service');
    const rushToggle = document.getElementById('estimator-rush');
    const outputDate = document.getElementById('estimator-date');
    const outputPrice = document.getElementById('estimator-price');

    if (!serviceSelect) return;

    const basePrices = {
        'fork-lower': 85,
        'fork-full': 160,
        'shock-air': 75,
        'shock-full': 140,
        'tuning': 200
    };

    const baseDays = {
        'fork-lower': 3,
        'fork-full': 5,
        'shock-air': 3,
        'shock-full': 5,
        'tuning': 7
    };

    function updateEstimates() {
        const service = serviceSelect.value;
        const isRush = rushToggle.checked;

        let days = baseDays[service] || 5;
        let price = basePrices[service] || 100;

        if (isRush) {
            days = Math.max(1, Math.floor(days * 0.4)); // 40% of time
            price += 40;
        }

        const completionDate = new Date();
        completionDate.setDate(completionDate.getDate() + days);

        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        outputDate.innerText = completionDate.toLocaleDateString('en-US', options);
        outputPrice.innerText = "$" + price;
    }

    serviceSelect.addEventListener('change', updateEstimates);
    rushToggle.addEventListener('change', updateEstimates);

    updateEstimates();
});
