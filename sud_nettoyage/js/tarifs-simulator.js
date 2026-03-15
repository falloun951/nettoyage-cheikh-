document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('price-simulator');
    const resultDiv = document.getElementById('sim-result');
    const priceValue = document.getElementById('price-value');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const surface = parseFloat(document.getElementById('sim-surface').value);
            const type = document.getElementById('sim-type').value;
            const freq = document.getElementById('sim-freq').value;

            let basePricePerSqm = 0;

            // Base price per type (HT/m²)
            if (type === 'copropriete') basePricePerSqm = 1.5;
            if (type === 'bureaux') basePricePerSqm = 2.0;
            if (type === 'chantier') basePricePerSqm = 4.0;

            // Freq multiplier for calculating the monthly/total estimate
            let multiplier = 1;
            if (freq === 'hebdo') multiplier = 4; // 4 times a month roughly
            if (freq === 'mensuel') multiplier = 1;
            if (freq === 'ponctuel') multiplier = 1.2; // Premium for one-shot

            let estimatedPrice = surface * basePricePerSqm * multiplier;

            // Minimum price logic (frais de déplacement / amortissement matériel minimal)
            if (estimatedPrice < 150) estimatedPrice = 150;

            priceValue.textContent = estimatedPrice.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            resultDiv.style.opacity = '0';
            resultDiv.style.display = 'block';

            // Simple animation
            setTimeout(() => {
                resultDiv.style.transition = 'opacity 0.5s ease-in-out';
                resultDiv.style.opacity = '1';
            }, 50);

            // Scroll to result
            resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    }
});
