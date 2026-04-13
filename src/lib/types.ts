import { z } from "zod";

export const OpenMeteoSchema = z.object({
	daily: z.object({
		weather_code: z.array(z.number()),
		temperature_2m_max: z.array(z.number()),
		temperature_2m_min: z.array(z.number()),
	}),
}).transform((d) => ({
	weather_code: d.daily.weather_code[0]!,
	temperature_max: d.daily.temperature_2m_max[0]!,
	temperature_min: d.daily.temperature_2m_min[0]!,
}));

export const OllamaResponseSchema = z.object({
	response: z.string(),
});

export type WeatherData = z.infer<typeof OpenMeteoSchema>;
