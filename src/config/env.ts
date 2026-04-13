import path from "node:path";
import z from "zod";

const defaultConfigPath = "config.yaml";

const EnvSchema = z.object({
	ESPRESSO_ENV: z.enum(["dev", "prod"]),
	LAT: z.coerce.number(),
	LONG: z.coerce.number(),
	OLLAMA_URL: z.string().default("http://localhost:11434"),
	OLLAMA_MODEL: z.string().default("llama3"),
	CONFIG_PATH: z.string()
		.or(z.undefined())
		.optional()
		.default(defaultConfigPath)
		.transform((v: string | undefined) => {
			if(!v) return defaultConfigPath;
			return v
		})
})

export type Env = z.infer<typeof EnvSchema>;

let _env: Env | null = null;
export const getEnv = (): Env => {
	if (_env) return _env;
	const result = EnvSchema.safeParse(process.env);
	if (!result.success) throw new Error(result.error.toString());
	_env = result.data;
	return _env;
}