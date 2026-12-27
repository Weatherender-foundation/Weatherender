document.addEventListener('DOMContentLoaded', function () {
    const i18n = window.weatherenderI18n;
    const toggleButton = document.getElementById('unit-toggle');
    const cityInput = document.getElementById('city-search');
    const searchForm = cityInput ? cityInput.closest('form') : null;
    let isMetric = document.documentElement.dataset.unit !== 'imperial';

    function createSvgElement(name, attributes, text) {
        const element = document.createElementNS('http://www.w3.org/2000/svg', name);
        Object.entries(attributes).forEach(function ([key, value]) {
            element.setAttribute(key, value);
        });
        if (text !== undefined) element.textContent = text;
        return element;
    }

    function chartValue(value, kind) {
        if (kind === 'temperature' && !isMetric) {
            return value * 9 / 5 + 32;
        }
        if (kind === 'pressure' && isMetric) {
            return value * 1.33322;
        }
        return value;
    }

    function formatChartValue(value, kind) {
        const precision = kind === 'pressure' || kind === 'humidity' ? 0 : 1;
        return String(Math.round(value * (10 ** precision)) / (10 ** precision));
    }

    function renderChart(svg) {
        const kind = svg.dataset.trend;
        const values = (svg.dataset.values || '')
            .split(',')
            .filter(Boolean)
            .map(Number)
            .map(function (value) {
                return chartValue(value, kind);
            })
            .filter(Number.isFinite);
        const labels = (svg.dataset.labels || '').split(',');
        svg.replaceChildren();

        let captionKey = 'charts.precipitation';
        if (kind === 'temperature') {
            captionKey = isMetric
                ? 'charts.temperature.metric'
                : 'charts.temperature.imperial';
        } else if (kind === 'pressure') {
            captionKey = isMetric
                ? 'charts.pressure.metric'
                : 'charts.pressure.imperial';
        } else if (kind === 'humidity') {
            captionKey = 'charts.humidity';
        }
        const caption = i18n.t(captionKey);
        svg.setAttribute('aria-label', caption);
        svg.appendChild(createSvgElement('title', {}, caption));

        const width = 360;
        const height = 180;
        const left = 42;
        const right = 8;
        const top = 12;
        const bottom = 24;
        const plotWidth = width - left - right;
        const plotHeight = height - top - bottom;

        if (!values.length) {
            svg.appendChild(createSvgElement('text', {
                x: width / 2,
                y: height / 2,
                'text-anchor': 'middle'
            }, i18n.t('charts.unavailable')));
            return;
        }

        let min = kind === 'precipitation' ? 0 : Math.min(...values);
        let max = Math.max(...values);
        if (min === max) {
            const padding = Math.max(Math.abs(min) * 0.05, 1);
            if (kind === 'precipitation') {
                min = 0;
                max += padding;
            } else {
                min = kind === 'humidity'
                    ? Math.max(0, min - padding)
                    : min - padding;
                max = kind === 'humidity'
                    ? Math.min(100, max + padding)
                    : max + padding;
            }
        } else if (kind !== 'precipitation') {
            const padding = (max - min) * 0.08;
            min = kind === 'humidity'
                ? Math.max(0, min - padding)
                : min - padding;
            max = kind === 'humidity'
                ? Math.min(100, max + padding)
                : max + padding;
        }

        function xPosition(index) {
            return values.length === 1
                ? left + plotWidth / 2
                : left + index * plotWidth / (values.length - 1);
        }

        function yPosition(value) {
            return top + (max - value) * plotHeight / (max - min);
        }

        [0, 0.5, 1].forEach(function (fraction) {
            const y = top + fraction * plotHeight;
            const tick = max - fraction * (max - min);
            svg.appendChild(createSvgElement('line', {
                x1: left,
                y1: y,
                x2: width - right,
                y2: y,
                class: 'chart-gridline'
            }));
            svg.appendChild(createSvgElement('text', {
                x: left - 8,
                y: y + 4,
                'text-anchor': 'end'
            }, formatChartValue(tick, kind)));
        });

        if (kind === 'precipitation') {
            const slotWidth = plotWidth / values.length;
            const barWidth = Math.min(36, slotWidth * 0.42);
            values.forEach(function (value, index) {
                const y = yPosition(value);
                svg.appendChild(createSvgElement('rect', {
                    x: xPosition(index) - barWidth / 2,
                    y: y,
                    width: barWidth,
                    height: Math.max(0, top + plotHeight - y),
                    rx: 2,
                    class: 'chart-series'
                }));
            });
        } else {
            const points = values.map(function (value, index) {
                return `${xPosition(index)},${yPosition(value)}`;
            }).join(' ');
            svg.appendChild(createSvgElement('polyline', {
                points: points,
                class: 'chart-series'
            }));
            values.forEach(function (value, index) {
                svg.appendChild(createSvgElement('circle', {
                    cx: xPosition(index),
                    cy: yPosition(value),
                    r: values.length > 12 ? 2 : 3,
                    class: 'chart-point'
                }));
            });
        }

        [0, Math.floor((values.length - 1) / 2), values.length - 1]
            .filter(function (index, position, indexes) {
                return indexes.indexOf(index) === position;
            })
            .forEach(function (index, position, indexes) {
                const label = labels[index] || '';
                const compactLabel = label.includes('.') ? label.slice(0, 5) : label;
                let anchor = 'middle';
                if (position === 0) anchor = 'start';
                if (position === indexes.length - 1) anchor = 'end';
                svg.appendChild(createSvgElement('text', {
                    x: xPosition(index),
                    y: height - 7,
                    'text-anchor': anchor
                }, compactLabel));
            });
    }

    function renderCharts() {
        document.querySelectorAll('.trend-chart').forEach(renderChart);
        document.querySelectorAll('[data-unit-for="temperature"]').forEach(function (element) {
            element.textContent = isMetric ? '°C' : '°F';
        });
        document.querySelectorAll('[data-unit-for="pressure"]').forEach(function (element) {
            element.textContent = isMetric ? 'hPa' : 'mmHg';
        });
    }

    function renderUnits() {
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

        if (toggleButton) {
            const unit = isMetric ? 'metric' : 'imperial';
            toggleButton.textContent = i18n.t(
                isMetric ? 'unitToggle.metric' : 'unitToggle.imperial'
            );
            toggleButton.dataset.unit = unit;
            toggleButton.setAttribute('aria-pressed', String(!isMetric));
            toggleButton.setAttribute(
                'aria-label',
                i18n.t(
                    isMetric
                        ? 'unitToggle.switchToImperial'
                        : 'unitToggle.switchToMetric'
                )
            );
            document.documentElement.dataset.unit = unit;
        }

        renderCharts();
    }

    document.querySelectorAll('.favorite-city').forEach(function (button) {
        button.addEventListener('click', function () {
            if (!cityInput || !searchForm) return;
            cityInput.value = button.dataset.city;
            searchForm.requestSubmit();
        });
    });

    if (toggleButton) {
        toggleButton.addEventListener('click', function () {
            isMetric = !isMetric;
            renderUnits();
        });
    }

    document.addEventListener('weatherender:languagechange', renderUnits);

    renderUnits();
});
