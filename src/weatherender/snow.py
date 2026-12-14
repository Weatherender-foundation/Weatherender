def _snow_status(status: str, condition_text: str) -> dict[str, str]:
    condition = condition_text.lower()
    if "heavy snow" in condition:
        status = "Powder"
    elif "moderate snow" in condition:
        status = f"{status} with powder"
    elif "light snow" in condition:
        status = f"{status} with light powder"
    return {"status": status}


def get_snow_state(
    temp_c: float = 0.0,
    min_temp_c: float = 0.0,
    max_temp_c: float = 0.0,
    humidity: int = 50,
    snow_depth_cm: float = 0.0,
    snow_24h_cm: float = 0.0,
    wind_kph: float = 0.0,
    cloud_cover: int = 0,
    condition_text: str = "",
    prev_day_max_temp: float = 0.0,
    totalprecip_mm: float = 0.0,
    will_it_snow: int = 0,
    totalsnow_cm: float = 0.0,
) -> dict:
    """Classify current snow conditions based on temperature, humidity,
    wind, and precipitation data, returning a dict with a `status` key
    (e.g. "Powder", "Wet snow", "Ice crust", "No snow")."""

    cond = condition_text.lower()
    snow_density = (totalprecip_mm / (snow_24h_cm * 10)) if snow_24h_cm > 0 else 0.1

    if temp_c > 15 or (will_it_snow == 0 and totalsnow_cm <= 0 and snow_depth_cm <= 0):
        return _snow_status("No snow", condition_text)

    if snow_depth_cm > 0 or snow_24h_cm > 0:
        is_freeze_thaw = max_temp_c > 0 and min_temp_c < 0
        if (
            is_freeze_thaw
            or prev_day_max_temp > 2.0
            or "ice" in cond
            or "freezing" in cond
        ) and snow_24h_cm < 5:
            return _snow_status("Ice crust", condition_text)

    if temp_c > 0.5 or (temp_c >= -0.5 and humidity > 80):
        if cloud_cover < 30 and temp_c > 0:
            return _snow_status("Spring slush", condition_text)
        return _snow_status("Wet snow", condition_text)

    if temp_c <= -5 and snow_24h_cm >= 15:
        if snow_density < 0.08:
            return _snow_status("Dry champagne powder!", condition_text)
        if wind_kph > 30:
            return _snow_status("Wind-drifted powder", condition_text)
        return _snow_status("Powder", condition_text)

    if wind_kph > 35:
        return _snow_status("Wind slab", condition_text)

    if temp_c <= 0:
        if snow_24h_cm >= 8:
            return _snow_status("Fresh, firm snow", condition_text)
        return _snow_status("Hard-packed snow", condition_text)

    return _snow_status("Unstable conditions", condition_text)
