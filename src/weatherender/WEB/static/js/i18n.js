(function () {
    'use strict';

    const STORAGE_KEY = 'weatherender-language';
    const DEFAULT_LANGUAGE = 'en';
    const SUPPORTED_LANGUAGES = ['en', 'ru'];

    const translations = {
        en: {
            'meta.title': 'Weatherender · Weather intelligence for skiers',
            'meta.description': 'Weatherender provides current conditions and forecasts for skiing destinations.',
            'brand.ariaLabel': 'Weatherender home',
            'brand.tagline': 'Weather intelligence for skiers',
            'masthead.dataTime': 'Data for {now} UTC',
            'language.current': 'English',
            'language.switch': 'Switch to Russian',
            'dashboard.ariaLabel': 'Weather dashboard',
            'search.kicker': 'Field station',
            'search.heading': 'Weather, mapped to where you are.',
            'search.description': 'Check current conditions, the next 24 hours, and the three-day outlook.',
            'search.label': 'City or coordinates',
            'search.placeholder': 'Paris, 48.8566,2.3522',
            'search.submit': 'Get weather',
            'current.kicker': 'Current conditions',
            'current.airTemperature': 'air temperature',
            'current.feelsLike': 'Feels like',
            'current.uvIndex': 'UV index',
            'current.humidity': 'Humidity',
            'current.pressure': 'Pressure',
            'current.wind': 'Wind',
            'current.gusts': 'Gusts',
            'current.cloudCover': 'Cloud cover',
            'current.visibility': 'Visibility',
            'current.precipitation': 'Precipitation',
            'current.snowCondition': 'Snow condition',
            'favorites.heading': 'Favorite cities',
            'favorites.ariaLabel': 'Get weather for {city}',
            'forecasts.ariaLabel': 'Weather forecasts',
            'hourly.kicker': 'Hourly',
            'hourly.heading': '24-hour outlook',
            'hourly.count': '{count} readings',
            'hourly.caption': 'Hourly weather forecast',
            'table.time': 'Time',
            'table.temperature': 'Temperature',
            'table.precipitation': 'Precipitation',
            'table.uv': 'UV',
            'table.pressure': 'Pressure',
            'daily.kicker': 'Daily',
            'daily.heading': 'Three-day forecast',
            'day.precipitation': 'Precipitation',
            'day.chance': 'Chance',
            'day.maxUv': 'Max UV',
            'day.wind': 'Wind',
            'day.gusts': 'Gusts',
            'day.snow': 'Snow',
            'trends.kicker': 'Forecast signals',
            'trends.heading': 'Trends',
            'trends.count': 'Hourly and three-day data',
            'trends.temperature': 'Temperature',
            'trends.pressure': 'Pressure',
            'trends.humidity': 'Humidity',
            'trends.precipitation': 'Precipitation',
            'trends.hourlyTemperature': 'Hourly temperature',
            'trends.hourlyPressure': 'Hourly pressure',
            'trends.hourlyHumidity': 'Hourly humidity',
            'trends.dailyPrecipitation': 'Daily precipitation',
            'footer.contact': 'Contact maintainer',
            'footer.copyright': '© 2026 Weatherender Foundation · Created and maintained by Alexey Lyapin.',
            'footer.licensed': 'Licensed under the',
            'footer.trademarks': 'Project name and branding are covered by',
            'footer.terms': 'separate terms',
            'unitToggle.metric': 'Metric',
            'unitToggle.imperial': 'Imperial',
            'unitToggle.switchToImperial': 'Switch to imperial units',
            'unitToggle.switchToMetric': 'Switch to metric units',
            'charts.temperature.metric': 'Hourly temperature forecast in degrees Celsius',
            'charts.temperature.imperial': 'Hourly temperature forecast in degrees Fahrenheit',
            'charts.pressure.metric': 'Hourly pressure forecast in hectopascals',
            'charts.pressure.imperial': 'Hourly pressure forecast in millimeters of mercury',
            'charts.humidity': 'Hourly humidity forecast in percent',
            'charts.precipitation': 'Three-day precipitation forecast in millimeters per day',
            'charts.unavailable': 'Forecast data unavailable'
        },
        ru: {
            'meta.title': 'Weatherender · Погода для горнолыжников',
            'meta.description': 'Weatherender показывает текущую погоду и прогноз для горнолыжных курортов.',
            'brand.ariaLabel': 'Главная страница Weatherender',
            'brand.tagline': 'Погода для горнолыжников',
            'masthead.dataTime': 'Данные на {now} UTC',
            'language.current': 'Русский',
            'language.switch': 'Переключить на английский',
            'dashboard.ariaLabel': 'Панель погоды',
            'search.kicker': 'Метеостанция',
            'search.heading': 'Погода там, где вы находитесь.',
            'search.description': 'Текущая погода, прогноз на 24 часа и на три дня вперёд.',
            'search.label': 'Город или координаты',
            'search.placeholder': 'Париж, 48.8566, 2.3522',
            'search.submit': 'Узнать погоду',
            'current.kicker': 'Текущая погода',
            'current.airTemperature': 'температура воздуха',
            'current.feelsLike': 'Ощущается как',
            'current.uvIndex': 'УФ-индекс',
            'current.humidity': 'Влажность',
            'current.pressure': 'Давление',
            'current.wind': 'Ветер',
            'current.gusts': 'Порывы ветра',
            'current.cloudCover': 'Облачность',
            'current.visibility': 'Видимость',
            'current.precipitation': 'Осадки',
            'current.snowCondition': 'Состояние снега',
            'favorites.heading': 'Избранные города',
            'favorites.ariaLabel': 'Погода для города {city}',
            'forecasts.ariaLabel': 'Прогноз погоды',
            'hourly.kicker': 'По часам',
            'hourly.heading': 'Прогноз на 24 часа',
            'hourly.count': 'Замеров: {count}',
            'hourly.caption': 'Почасовой прогноз погоды',
            'table.time': 'Время',
            'table.temperature': 'Температура',
            'table.precipitation': 'Осадки',
            'table.uv': 'УФ',
            'table.pressure': 'Давление',
            'daily.kicker': 'По дням',
            'daily.heading': 'Прогноз на три дня',
            'day.precipitation': 'Осадки',
            'day.chance': 'Вероятность осадков',
            'day.maxUv': 'Макс. УФ-индекс',
            'day.wind': 'Ветер',
            'day.gusts': 'Порывы ветра',
            'day.snow': 'Снег',
            'trends.kicker': 'Показатели прогноза',
            'trends.heading': 'Динамика',
            'trends.count': 'Почасовые данные и прогноз на три дня',
            'trends.temperature': 'Температура',
            'trends.pressure': 'Давление',
            'trends.humidity': 'Влажность',
            'trends.precipitation': 'Осадки',
            'trends.hourlyTemperature': 'Температура по часам',
            'trends.hourlyPressure': 'Давление по часам',
            'trends.hourlyHumidity': 'Влажность по часам',
            'trends.dailyPrecipitation': 'Осадки по дням',
            'footer.contact': 'Написать разработчику',
            'footer.copyright': '© 2026 Weatherender Foundation · Проект создан и поддерживается Алексеем Ляпиным.',
            'footer.licensed': 'Лицензия:',
            'footer.trademarks': 'Название и брендинг проекта регулируются',
            'footer.terms': 'отдельными условиями',
            'unitToggle.metric': 'Метрические',
            'unitToggle.imperial': 'Имперские',
            'unitToggle.switchToImperial': 'Переключить на имперские единицы',
            'unitToggle.switchToMetric': 'Переключить на метрические единицы',
            'charts.temperature.metric': 'Почасовой прогноз температуры в градусах Цельсия',
            'charts.temperature.imperial': 'Почасовой прогноз температуры в градусах Фаренгейта',
            'charts.pressure.metric': 'Почасовой прогноз давления в гектопаскалях',
            'charts.pressure.imperial': 'Почасовой прогноз давления в миллиметрах ртутного столба',
            'charts.humidity': 'Почасовой прогноз влажности в процентах',
            'charts.precipitation': 'Прогноз осадков на три дня в миллиметрах в сутки',
            'charts.unavailable': 'Нет данных прогноза'
        }
    };

    const dynamicRussian = {
        'Sunny': 'Солнечно',
        'Clear': 'Ясно',
        'Partly cloudy': 'Переменная облачность',
        'Cloudy': 'Облачно',
        'Overcast': 'Пасмурно',
        'Mist': 'Дымка',
        'Patchy rain possible': 'Местами возможен дождь',
        'Patchy rain nearby': 'Местами дождь в окрестностях',
        'Patchy snow possible': 'Местами возможен снег',
        'Patchy snow nearby': 'Местами снег в окрестностях',
        'Patchy sleet possible': 'Местами возможен мокрый снег',
        'Patchy sleet nearby': 'Местами мокрый снег в окрестностях',
        'Patchy freezing drizzle possible': 'Местами возможна ледяная морось',
        'Patchy freezing drizzle nearby': 'Местами ледяная морось в окрестностях',
        'Thundery outbreaks possible': 'Возможны локальные грозы',
        'Thundery outbreaks nearby': 'В окрестностях грозы',
        'Blowing snow': 'Позёмок',
        'Blizzard': 'Метель',
        'Fog': 'Туман',
        'Freezing fog': 'Ледяной туман',
        'Patchy light drizzle': 'Местами слабая морось',
        'Light drizzle': 'Слабая морось',
        'Freezing drizzle': 'Ледяная морось',
        'Heavy freezing drizzle': 'Сильная ледяная морось',
        'Patchy light rain': 'Местами небольшой дождь',
        'Light rain': 'Небольшой дождь',
        'Moderate rain at times': 'Временами умеренный дождь',
        'Moderate rain': 'Умеренный дождь',
        'Heavy rain at times': 'Временами сильный дождь',
        'Heavy rain': 'Сильный дождь',
        'Light freezing rain': 'Небольшой ледяной дождь',
        'Moderate or heavy freezing rain': 'Умеренный или сильный ледяной дождь',
        'Light sleet': 'Небольшой мокрый снег',
        'Moderate or heavy sleet': 'Умеренный или сильный мокрый снег',
        'Patchy light snow': 'Местами небольшой снег',
        'Light snow': 'Небольшой снег',
        'Patchy moderate snow': 'Местами умеренный снег',
        'Moderate snow': 'Умеренный снег',
        'Patchy heavy snow': 'Местами сильный снег',
        'Heavy snow': 'Сильный снег',
        'Ice pellets': 'Ледяная крупа',
        'Light rain shower': 'Небольшой ливень',
        'Moderate or heavy rain shower': 'Умеренный или сильный ливень',
        'Torrential rain shower': 'Сильный проливной дождь',
        'Light sleet showers': 'Небольшие ливни с мокрым снегом',
        'Moderate or heavy sleet showers': 'Умеренные или сильные ливни с мокрым снегом',
        'Light snow showers': 'Небольшие снегопады',
        'Moderate or heavy snow showers': 'Умеренные или сильные снегопады',
        'Light showers of ice pellets': 'Небольшие ливни с ледяной крупой',
        'Moderate or heavy showers of ice pellets': 'Умеренные или сильные ливни с ледяной крупой',
        'Patchy light rain with thunder': 'Местами небольшой дождь с грозой',
        'Moderate or heavy rain with thunder': 'Умеренный или сильный дождь с грозой',
        'Patchy light snow with thunder': 'Местами небольшой снег с грозой',
        'Moderate or heavy snow with thunder': 'Умеренный или сильный снег с грозой',
        'No snow': 'Снега нет',
        'No snow data': 'Нет данных о снеге',
        'Powder': 'Пухляк',
        'Ice crust': 'Ледяная корка',
        'Spring slush': 'Весенняя каша',
        'Wet snow': 'Мокрый снег',
        'Dry champagne powder!': 'Сухой пухляк — как шампанское!',
        'Wind-drifted powder': 'Пухляк, наметённый ветром',
        'Wind slab': 'Ветровая плита',
        'Fresh, firm snow': 'Свежий плотный снег',
        'Hard-packed snow': 'Укатанный снег',
        'Unstable conditions': 'Неустойчивые условия',
        'Amsterdam': 'Амстердам',
        'New York': 'Нью-Йорк',
        'Tokyo': 'Токио',
        'Moscow': 'Москва',
        'Berlin': 'Берлин'
    };

    function loadLanguage() {
        try {
            const stored = window.localStorage.getItem(STORAGE_KEY);
            if (SUPPORTED_LANGUAGES.includes(stored)) return stored;
        } catch (error) {
            console.warn('Language preference could not be read.', error);
        }
        return DEFAULT_LANGUAGE;
    }

    function saveLanguage(value) {
        try {
            window.localStorage.setItem(STORAGE_KEY, value);
        } catch (error) {
            console.warn('Language preference could not be saved.', error);
        }
    }

    let language = loadLanguage();

    function interpolate(template, values) {
        return template.replace(/\{(\w+)\}/g, function (match, name) {
            return Object.prototype.hasOwnProperty.call(values, name)
                ? translateText(values[name])
                : match;
        });
    }

    function t(key, values) {
        const catalog = translations[language] || translations[DEFAULT_LANGUAGE];
        const template = Object.prototype.hasOwnProperty.call(catalog, key)
            ? catalog[key]
            : (translations[DEFAULT_LANGUAGE][key] || key);
        return values ? interpolate(template, values) : template;
    }

    function translateText(text) {
        if (language !== 'ru') return text;
        if (Object.prototype.hasOwnProperty.call(dynamicRussian, text)) {
            return dynamicRussian[text];
        }
        const lightPowder = text.match(/^(.+) with light powder$/);
        if (lightPowder) {
            const base = translateText(lightPowder[1]);
            if (base === dynamicRussian['No snow']) return base;
            return `${base} с лёгкой порошей`;
        }
        const powder = text.match(/^(.+) with powder$/);
        if (powder) {
            const base = translateText(powder[1]);
            if (base === dynamicRussian['No snow']) return base;
            return `${base} с порошей`;
        }
        return text;
    }

    function elementValues(element) {
        return element.dataset;
    }

    function updateToggle(button) {
        if (!button) return;
        button.textContent = t('language.current');
        button.dataset.language = language;
        button.setAttribute('aria-label', t('language.switch'));
        button.setAttribute('lang', language);
    }

    function applyLanguage() {
        document.documentElement.lang = language;

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            const translated = t(element.dataset.i18n);
            element.textContent = interpolate(translated, elementValues(element));
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
            const translated = t(element.dataset.i18nAriaLabel);
            element.setAttribute(
                'aria-label',
                interpolate(translated, elementValues(element))
            );
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (element) {
            const translated = t(element.dataset.i18nPlaceholder);
            element.setAttribute(
                'placeholder',
                interpolate(translated, elementValues(element))
            );
        });

        document.querySelectorAll('[data-i18n-text]').forEach(function (element) {
            if (!element.dataset.i18nSource) {
                element.dataset.i18nSource = element.textContent
                    .trim()
                    .replace(/\s+/g, ' ');
            }
            element.textContent = translateText(element.dataset.i18nSource);
        });

        const description = document.querySelector('meta[name="description"]');
        if (description) description.setAttribute('content', t('meta.description'));

        updateToggle(document.getElementById('language-toggle'));
        document.dispatchEvent(new CustomEvent('weatherender:languagechange', {
            detail: { language: language }
        }));
    }

    const toggleButton = document.getElementById('language-toggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', function () {
            language = language === 'en' ? 'ru' : 'en';
            saveLanguage(language);
            applyLanguage();
        });
    }

    window.weatherenderI18n = {
        getLanguage: function () {
            return language;
        },
        t: t,
        translateText: translateText
    };

    applyLanguage();
})();
