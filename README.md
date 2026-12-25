# Wind Compass

<img src="images/icon.png" alt="Wind Compass icon" width="96" height="96" />

A dashboard card that shows wind speed and the direction the wind is coming from.

![Wind Compass card showing 16 km/h from the north](images/wind-compass.png)

The card reads wind speed and direction sensors when you set them. A weather entity can fill any wind value you leave empty. The last day of wind is drawn as a rose: longer petals mean the wind came from that direction more often, and brighter petals mean it was stronger. You can choose the speed unit in the card editor.

## Install

<!-- ha-marketplace:exclude-start -->

This card is a Marketplace dashboard plugin. Home Assistant 2026.11 or later is required.

1. Open **Settings > Marketplace**.
2. Select **Add from link**.
3. Enter this repository as a GitHub URL, or as `kstatho/wind-compass`.
4. Select **Add**, open the repository, then select **Install**.
5. Reload the browser.

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=kstatho&repository=wind-compass&category=plugin)

Until the repository is public on GitHub, copy `dist/wind-compass.js` to `www/community/wind-compass/wind-compass.js` and add `/local/community/wind-compass/wind-compass.js` as a dashboard resource of type JavaScript module.

<!-- ha-marketplace:exclude-end -->

After the card is installed, add it from the dashboard card picker, or with YAML:

```yaml
type: custom:wind-compass
entity: weather.home
```

For separate sensors, including MQTT discovery sensors from a weather station:

```yaml
type: custom:wind-compass
speed_entity: sensor.wind_speed
direction_entity: sensor.wind_direction
gust_entity: sensor.wind_gust
temperature_entity: sensor.outdoor_temperature
speed_unit: km/h
```

## Options

| Option | Description |
| --- | --- |
| `entity` | Weather entity. Used for a wind value only when the matching sensor is not set. |
| `speed_entity` | Wind speed sensor. Takes priority over the weather entity. |
| `direction_entity` | Wind direction sensor, in degrees. Takes priority over the weather entity. |
| `gust_entity` | Optional gust sensor. |
| `temperature_entity` | Optional temperature sensor or weather entity. |
| `name` | Accessible name for the card. |
| `speed_unit` | How speed is shown: `auto`, `km/h`, `m/s`, `mph`, `kn`, `ft/s`, or `Bft`. Default `auto`. |
| `temperature_unit` | How an optional temperature is converted: `auto`, `°C`, or `°F`. Default `auto`. |
| `show_history` | Draw the wind rose from recent history. Default `true`. |
| `history_minutes` | History window in minutes. Default `1440`. |

The visual editor can set the same options.

## Development

```bash
npm install
npm run build
npm run preview
```

Open `http://127.0.0.1:4173`. The official Home Assistant demo embed is in `demo/index.html`.
