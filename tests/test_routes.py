from pathlib import Path
from unittest.mock import MagicMock, patch


class TestRoutes:
    def test_production_template_uses_jinja_and_has_avatar(self):
        template_path = (
            Path(__file__).parents[1] / "src/weatherender/WEB/templates/index.html"
        )
        template = template_path.read_text(encoding="utf-8")

        assert "{{" in template
        assert "{%" in template
        assert "images/weatherender-avatar.png" in template
        assert '<a class="brand"' in template
        brand = template.split('<a class="brand"', 1)[1].split("</a>", 1)[0]
        assert 'class="weatherender-avatar"' in brand
        assert 'class="brand-mark"' not in brand
        assert '<div class="masthead-actions">' in template
        actions = template.split('<div class="masthead-actions">', 1)[1].split(
            "</div>", 1
        )[0]
        assert 'class="weatherender-avatar"' not in actions

    def test_template_has_language_toggle_and_translations(self):
        template_path = (
            Path(__file__).parents[1] / "src/weatherender/WEB/templates/index.html"
        )
        template = template_path.read_text(encoding="utf-8")

        assert 'id="language-toggle"' in template
        assert 'class="language-toggle"' in template
        assert 'aria-label="Switch to Russian"' in template
        assert 'data-language="en"' in template
        assert 'data-i18n="search.heading"' in template
        assert 'data-i18n-aria-label="favorites.ariaLabel"' in template
        assert 'data-i18n-placeholder="search.placeholder"' in template
        assert template.index("js/i18n.js") < template.index("js/units.js")

    def test_dashboard_weather_panels_stretch_to_shared_height(self):
        stylesheet_path = (
            Path(__file__).parents[1] / "src/weatherender/WEB/static/css/style.css"
        )
        stylesheet = stylesheet_path.read_text(encoding="utf-8")
        dashboard_styles = stylesheet.split(".dashboard {", 1)[1].split("}", 1)[0]
        search_panel_styles = stylesheet.split(".search-panel {", 1)[1].split("}", 1)[0]

        assert "align-items: stretch;" in dashboard_styles
        assert "justify-content: space-between;" in search_panel_styles

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    def test_index_get_no_api_key_shows_key_prompt(
        self, mock_config, mock_session_local, client
    ):
        mock_config.WEATHER_API_KEY = None
        mock_session_local.return_value = MagicMock()
        response = client.get("/")
        assert response.status_code == 200
        assert b"API key is missing" in response.data
        assert b"Weatherender Foundation" in response.data
        assert b"Alexey Lyapin" in response.data
        assert b"GNU AGPL v3.0" in response.data
        assert b"TRADEMARKS.md" in response.data
        assert b"mailto:alexey.lyapin.inbox@gmail.com" in response.data
        assert b"Contact maintainer" in response.data

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_get_success_shows_weather(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_city.return_value = "Berlin"
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/")
        assert response.status_code == 200
        assert b"Berlin" in response.data
        brand = response.data.split(b'<a class="brand"', 1)[1].split(b"</a>", 1)[0]
        assert b'class="weatherender-avatar"' in brand
        assert b'class="brand-mark"' not in brand
        actions = response.data.split(b'<div class="masthead-actions">', 1)[1].split(
            b"</div>", 1
        )[0]
        assert b'class="weatherender-avatar"' not in actions
        assert b'href="/static/css/style.css"' in response.data
        assert b'src="/static/js/units.js"' in response.data
        assert b'id="weather-dashboard"' in response.data
        assert b'aria-pressed="false"' in response.data
        assert b'aria-live="polite"' in response.data
        assert b'class="forecast-grid"' in response.data
        assert b"images/weatherender-avatar.png" in response.data
        assert b'<dt data-i18n="current.feelsLike">Feels like</dt>' in response.data
        assert b'<dt data-i18n="current.wind">Wind</dt>' in response.data
        assert b'<dt data-i18n="current.visibility">Visibility</dt>' in response.data
        assert b'data-i18n="day.snow"' not in response.data
        assert (
            b'<h2 id="favorites-heading" data-i18n="favorites.heading">'
            b"Favorite cities</h2>" in response.data
        )
        search_panel = response.data.split(b'<section class="search-panel"', 1)[
            1
        ].split(b"</section>", 1)[0]
        current_panel = response.data.split(b'class="current-panel"', 1)[1].split(
            b'class="forecast-grid"', 1
        )[0]
        assert b"Favorite cities" not in search_panel
        assert b"Favorite cities" in current_panel
        assert current_panel.index(b"Snow condition") < current_panel.index(
            b"Favorite cities"
        )
        cities = (b"Amsterdam", b"New York", b"Tokyo", b"Moscow", b"Berlin")
        for city in cities:
            assert city in response.data
        city_positions = [
            current_panel.index(b'data-city="' + city + b'"') for city in cities
        ]
        assert city_positions == sorted(city_positions)
        assert (
            b'<h2 id="trends-heading" data-i18n="trends.heading">Trends</h2>'
            in response.data
        )
        for trend in (b"temperature", b"pressure", b"precipitation", b"humidity"):
            assert b'data-trend="' + trend + b'"' in response.data
        assert b'data-values="760,760"' in response.data
        assert b'data-values="0,0"' in response.data
        assert b'data-values="44,68"' in response.data

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_head_request_returns_empty_response(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        response = client.head("/")
        assert response.status_code == 200
        assert response.data == b""
        mock_get_city.assert_not_called()
        mock_get_weather.assert_not_called()

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_robot_datacenter_falls_back_to_london(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_city.return_value = "Robot-Datacenter"
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/", headers={"User-Agent": "Mozilla/5.0"})
        assert response.status_code == 200
        mock_get_weather.assert_called_with("London", api_key="fake-key")
        assert b"Berlin" in response.data

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_elevation")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_applies_high_elevation_correction(
        self,
        mock_get_city,
        mock_get_weather,
        mock_get_elevation,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_city.return_value = "Berlin"
        weather = {
            **fake_weather_response,
            "location": {
                **fake_weather_response["location"],
                "lat": 52.52,
                "lon": 13.4,
            },
            "current": {**fake_weather_response["current"], "temp_c": 10.0},
        }
        mock_get_weather.return_value = weather
        mock_get_elevation.return_value = 500.0
        response = client.get("/", headers={"User-Agent": "Mozilla/5.0"})
        assert response.status_code == 200
        assert b"Berlin" in response.data
        mock_get_elevation.assert_called_once_with(52.52, 13.4)

    def test_api_weather_requires_user_agent(self, client):
        response = client.get("/api/weather?city=Berlin", headers={"User-Agent": ""})
        assert response.status_code == 400
        assert b"User-Agent header required" in response.data

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_ignores_monitor_user_agent(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        response = client.get("/", headers={"User-Agent": "UptimeRobot/2.1"})
        assert response.status_code == 200
        mock_get_city.assert_not_called()
        mock_get_weather.assert_not_called()

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    def test_index_exception_returns_500(
        self,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_weather.side_effect = RuntimeError("boom")
        response = client.get("/", headers={"User-Agent": "Mozilla/5.0"})
        assert response.status_code == 500
        assert b"Internal Server Error" in response.data

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_post_valid_city_from_form(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = fake_weather_response
        response = client.post("/", data={"city": "Berlin"})
        assert response.status_code == 200
        assert b"Berlin" in response.data
        mock_get_weather.assert_called_with("Berlin", api_key="fake-key")
        mock_get_city.assert_not_called()

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_post_invalid_city_from_form(
        self, mock_get_city, mock_get_weather, mock_config, mock_session_local, client
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        response = client.post("/", data={"city": ""})
        assert response.status_code == 200
        assert b"city must be a string" in response.data
        mock_get_city.assert_not_called()

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_post_city_not_found_shows_error(
        self, mock_get_city, mock_get_weather, mock_config, mock_session_local, client
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = {
            "error": {
                "message": "City 'Invalid-city' not found.",
                "code": "city_not_found",
            }
        }
        response = client.post("/", data={"city": "Invalid-city"})
        assert response.status_code == 200
        assert (
            b"City &#39;Invalid-city&#39; not found" in response.data
        )  # &#39; is the HTML entity for a single quote
        mock_get_city.assert_not_called()

    @patch("weatherender.WEB.app.SessionLocal")
    def test_health_check_db_ok_returns_200(self, mock_session_local, client):
        mock_session = MagicMock()
        mock_session_local.return_value = mock_session
        response = client.get("/health")
        data = response.get_json()
        assert data["status"] == "ok"
        assert response.status_code == 200

    @patch("weatherender.WEB.app.SessionLocal")
    def test_health_check_db_error_returns_503(self, mock_session_local, client):
        mock_session = MagicMock()
        mock_session_local.return_value = mock_session
        mock_session.execute.side_effect = Exception("db down")
        response = client.get("/health")
        data = response.get_json()
        assert data["status"] == "error"
        assert response.status_code == 503

    @patch("weatherender.WEB.api_routes.SessionLocal")
    @patch("weatherender.WEB.api_routes.WeatherService.get_weather")
    def test_index_get_success_return_weather(
        self, mock_get_weather, mock_session_local, client, fake_weather_response
    ):
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/api/weather?city=Berlin")
        data = response.get_json()
        assert response.status_code == 200
        assert "error" not in data
        assert data["location"]["name"] == "Berlin"

    @patch("weatherender.WEB.api_routes.SessionLocal")
    @patch("weatherender.WEB.api_routes.WeatherService.get_weather")
    def test_index_city_not_found(self, mock_get_weather, mock_session_local, client):
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = {
            "error": {"message": "City 'Invalid-city' not found."}
        }
        response = client.get("/api/weather?city=Invalid-city")
        data = response.get_json()
        assert response.status_code == 502
        assert "error" in data
        assert data["error"]["message"] == "City 'Invalid-city' not found."

    @patch("weatherender.WEB.api_routes.SessionLocal")
    @patch("weatherender.WEB.api_routes.WeatherService.get_weather")
    def test_api_weather_upstream_error_returns_502(
        self, mock_get_weather, mock_session_local, client
    ):
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = {
            "error": {
                "message": "Weather provider unavailable",
                "code": "upstream_unavailable",
            }
        }

        response = client.get("/api/weather?city=Berlin")

        assert response.status_code == 502
        assert response.get_json() == {
            "error": {"message": "Weather provider unavailable"}
        }

    @patch("weatherender.WEB.api_routes.SessionLocal")
    def test_api_weather_missing_city_param(self, mock_session_local, client):
        mock_session_local.return_value = MagicMock()
        response = client.get("/api/weather")
        data = response.get_json()
        assert response.status_code == 400
        assert data["error"]["city"] == ["Missing data for required field."]

    @patch("weatherender.WEB.api_routes.SessionLocal")
    def test_weather_city_is_none(self, mock_session_local, client):
        mock_session_local.return_value = MagicMock()
        response = client.get("/api/weather?city=")
        data = response.get_json()
        assert response.status_code == 400
        assert data["error"]["city"] == ["Length must be between 1 and 100."]

    def test_ping_endpoint(self, client):
        """Test that the uptime monitor ping route returns 200 OK without DB side effects"""
        response = client.get("/api/ping")
        assert response.status_code == 200
        assert response.get_json() == {"status": "ok"}

    def test_ping_never_rate_limited(self, client):
        for _ in range(100):
            response = client.get("/api/ping")
            assert response.status_code != 429

    @patch("weatherender.WEB.api_routes.SessionLocal")
    @patch("weatherender.WEB.api_routes.WeatherService.get_weather")
    def test_api_weather_includes_snow_state(
        self, mock_get_weather, mock_session_local, client, fake_weather_response
    ):
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/api/weather?city=London")
        data = response.get_json()

        assert response.status_code == 200
        assert "snow_state" in data
        assert "status" in data["snow_state"]
        assert "snow_forecast" in data
        assert isinstance(data["snow_forecast"], list)
        assert len(data["snow_forecast"]) == 2
        assert data["snow_forecast"][0]["date"] == "2026-07-16"
        assert "status" in data["snow_forecast"][0]["snow_state"]
        assert data["attribution"] == {
            "copyright": "© 2026 Weatherender Foundation",
            "author": "Alexey Lyapin",
            "license": "GNU Affero General Public License v3.0",
            "license_url": "https://github.com/Weatherender-foundation/Weatherender/blob/main/LICENSE",
            "trademarks_url": "https://github.com/Weatherender-foundation/Weatherender/blob/main/TRADEMARKS.md",
        }

    @patch("weatherender.WEB.api_routes.SessionLocal")
    @patch("weatherender.WEB.api_routes.WeatherService.get_weather")
    def test_api_weather_no_forecast_days(
        self, mock_get_weather, mock_session_local, client
    ):
        empty_forecast_response = {
            "current": {"temp_c": 20, "condition": {"text": "Sunny"}},
            "forecast": {"forecastday": []},
        }
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = empty_forecast_response
        response = client.get("/api/weather?city=London")
        data = response.get_json()

        assert response.status_code == 200
        assert data["snow_state"]["status"] == "No snow data"
        assert data["snow_forecast"] == []

    def test_swagger_security_headers(self, client):
        response = client.get("/apidocs/")
        assert "Content-Security-Policy" in response.headers

    def test_get_apispec_endpoint(self, client):
        response = client.get("/api/apispec.json")
        assert response.status_code == 200
        assert isinstance(response.get_json(), dict)

    @patch("weatherender.WEB.api_routes.SessionLocal")
    @patch("weatherender.WEB.api_routes.WeatherService.get_weather")
    def test_api_weather_multi_day_forecast(
        self, mock_get_weather, mock_session_local, client, fake_weather_response
    ):
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/api/weather?city=London")
        assert response.status_code == 200
        data = response.get_json()
        assert len(data["snow_forecast"]) == 2

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_multi_day_forecast(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_city.return_value = "Berlin"
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/")
        assert response.status_code == 200

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    def test_index_user_agent_bot_handling(
        self,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/", headers={"User-Agent": "Uptimerobot/1.0"})
        assert response.status_code == 200

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_city_not_found_error_rendering(
        self,
        mock_get_city,
        mock_get_weather,
        mock_config,
        mock_session_local,
        client,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_city.return_value = "UnknownCity"
        mock_get_weather.return_value = {"error": {"message": "City not found"}}
        response = client.get("/")
        assert response.status_code == 200
        assert b"City not found" in response.data

    @patch("weatherender.WEB.app.SessionLocal")
    @patch("weatherender.WEB.app.Config")
    @patch(
        "weatherender.WEB.app.WeatherService.get_elevation",
        side_effect=Exception("Elevation failed"),
    )
    @patch("weatherender.WEB.app.WeatherService.get_weather")
    @patch("weatherender.WEB.app.WeatherService.get_city_by_ip")
    def test_index_elevation_exception_handled(
        self,
        mock_get_city,
        mock_get_weather,
        mock_elevation,
        mock_config,
        mock_session_local,
        client,
        fake_weather_response,
    ):
        mock_config.WEATHER_API_KEY = "fake-key"
        mock_session_local.return_value = MagicMock()
        mock_get_city.return_value = "Berlin"
        mock_get_weather.return_value = fake_weather_response
        response = client.get("/")
        assert response.status_code == 200
