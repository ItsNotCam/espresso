import { getEnv } from "@config";
import { getConfig } from "@lib/store";
import { OpenMeteoSchema, OllamaResponseSchema, type WeatherData } from "@lib/types";

const WMO_DESCRIPTIONS: Record<number, string> = {
	0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
	45: "Foggy", 48: "Icy fog",
	51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
	61: "Light rain", 63: "Rain", 65: "Heavy rain",
	71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
	80: "Light showers", 81: "Showers", 82: "Violent showers",
	85: "Snow showers", 86: "Heavy snow showers",
	95: "Thunderstorm", 96: "Thunderstorm w/ hail", 99: "Thunderstorm w/ heavy hail",
};

const wmoDescription = (code: number) => WMO_DESCRIPTIONS[code] ?? `Code ${code}`;

const fixArticles = (text: string) =>
	text.replace(/\b(a|an)\s+\[([^\]]+)\]/gi, (_, _article, drink) => {
		const startsWithVowel = /^[aeiou]/i.test(drink);
		return `${startsWithVowel ? "an" : "a"} [${drink}]`;
	});

const fetchWeather = async (lat: number, long: number): Promise<WeatherData> => {
	const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto&temperature_unit=fahrenheit`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Weather fetch failed: ${res.status}`);
	return OpenMeteoSchema.parse(await res.json());
};

const summariseWithOllama = async (weather: WeatherData, systemPrompt: string): Promise<string> => {
	const env = getEnv();
	const prompt = `Weather forecast: weather_code=${weather.weather_code}, high=${weather.temperature_max}°F, low=${weather.temperature_min}°F`;

	const res = await fetch(`${env.OLLAMA_URL}/api/generate`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			model: env.OLLAMA_MODEL,
			system: systemPrompt,
			prompt,
			stream: false,
		}),
	});

	if (!res.ok) throw new Error(`Ollama request failed: ${res.status}`);
	const recommendation = fixArticles(OllamaResponseSchema.parse(await res.json()).response.trim());
	const forecast = `${wmoDescription(weather.weather_code)}  ${weather.temperature_max}°F↑ ${weather.temperature_min}°F↓`;
	return `${forecast}\n${recommendation}`;
};

export const getWeatherSummary = async (): Promise<string> => {
	const env = getEnv();
	const config = await getConfig();
	const drinkNames = config.drinks.map((d: { name: string }) => d.name).join(", ");
	const systemPrompt = config.weatherPrompt.replace("%1", drinkNames);
	const weather = await fetchWeather(env.LAT, env.LONG);
	return summariseWithOllama(weather, systemPrompt);
};
