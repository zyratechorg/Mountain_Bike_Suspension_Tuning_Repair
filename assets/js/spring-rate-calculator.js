/**
 * Spring Rate Calculator Logic
 */

document.addEventListener('DOMContentLoaded', function() {
    const calcForm = document.getElementById('spring-rate-calc');
    if (!calcForm) return;

    const weightInput = document.getElementById('rider-weight');
    const unitToggle = document.getElementById('weight-unit'); // kg/lb
    const bikeType = document.getElementById('bike-type');
    const travelInput = document.getElementById('bike-travel');
    const styleInput = document.getElementById('riding-style');
    
    const outputRate = document.getElementById('calc-output-rate');
    const outputPsi = document.getElementById('calc-output-psi');
    const outputSag = document.getElementById('calc-output-sag');

    function calculate() {
        let weight = parseFloat(weightInput.value);
        if (isNaN(weight) || weight <= 0) return;

        // Convert to kg for internal calc
        if (unitToggle.value === 'lb') {
            weight = weight * 0.453592;
        }

        const bikeFactor = bikeType.value === 'dh' ? 1.2 : (bikeType.value === 'enduro' ? 1.1 : 1.0);
        const styleFactor = styleInput.value === 'aggressive' ? 1.15 : (styleInput.value === 'smooth' ? 0.9 : 1.0);
        
        // Simplified heuristic for coil rate (lbs/in)
        // Rate = (Weight * Factor) / Travel Ratio
        const baseRate = weight * 6.5 * bikeFactor * styleFactor;
        
        // Simplified heuristic for air PSI
        const basePsi = weight * 1.1 * bikeFactor * styleFactor;

        // Target Sag %
        const sagTarget = bikeType.value === 'dh' ? '30%' : (bikeType.value === 'enduro' ? '28%' : '25%');

        // Update UI
        outputRate.innerText = Math.round(baseRate / 50) * 50 + " lbs/in";
        outputPsi.innerText = Math.round(basePsi) + " PSI";
        outputSag.innerText = sagTarget;
    }

    [weightInput, unitToggle, bikeType, travelInput, styleInput].forEach(el => {
        el.addEventListener('change', calculate);
        el.addEventListener('input', calculate);
    });

    calculate(); // Initial run
});
