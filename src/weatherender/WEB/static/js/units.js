document.addEventListener('DOMContentLoaded', function () {
    const toggleButton = document.getElementById('unit-toggle');
    if (!toggleButton) return;

    let isMetric = true;

    function render() {
        document.querySelectorAll('.temp-value').forEach(function (element) {
            const celsius = parseFloat(element.dataset.c);
            if (Number.isNaN(celsius)) return;
            element.textContent = isMetric
                ? `${celsius}°C`
                : `${Math.round((celsius * 9 / 5 + 32) * 10) / 10}°F`;
        });

        document.querySelectorAll('.speed-value').forEach(function (element) {
            const kmh = parseFloat(element.dataset.kmh);
            if (Number.isNaN(kmh)) return;
            element.textContent = isMetric
                ? `${kmh} km/h`
                : `${Math.round(kmh * 0.621371 * 10) / 10} mph`;
        });

        const unit = isMetric ? 'metric' : 'imperial';
        toggleButton.textContent = isMetric ? 'Metric' : 'Imperial';
        toggleButton.dataset.unit = unit;
        toggleButton.setAttribute('aria-pressed', String(!isMetric));
        toggleButton.setAttribute(
            'aria-label',
            isMetric ? 'Switch to imperial units' : 'Switch to metric units'
        );
        document.documentElement.dataset.unit = unit;
    }

    toggleButton.addEventListener('click', function () {
        isMetric = !isMetric;
        render();
    });

    render();
});
