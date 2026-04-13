import z from "zod";

const DrinkSchema = z.object({
	name: z.string(),
	steps: z.array(z.object({
		pumpId: z.string(),
		amountMl: z.coerce.number()
	}))
})

const PumpSchema = z.object({
	id: z.string(),
	pin: z.coerce.number(),
	flowRateMlPerMs: z.coerce.number()
})

export const ConfigSchema = z.object({
	weatherPrompt: z.string(),
	pumps: z.array(PumpSchema),
	drinks: z.array(DrinkSchema),
})

export type Pump = z.infer<typeof PumpSchema>;
export type Drink = z.infer<typeof DrinkSchema>;
export type Config = z.infer<typeof ConfigSchema>;
