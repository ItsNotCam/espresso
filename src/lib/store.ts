import { create } from "zustand";
import { ConfigSchema, type Config, getEnv } from "@config";

export type Screen = "dashboard" | "order" | "confirm" | "brewing" | "emergency-stop" | "post-brew";
import { YAML } from "bun";

export type AppState = {
  didTryQuit: boolean;
  handleCtrl: (input: string) => boolean;

  config: Config | null;
  loadConfig: () => Promise<Config>;

  screenHistory: Screen[];
  navigate: (screen: Screen) => void;
  goBack: () => void;
  screen: Screen;

	status: "ready" | "brewing";
	setStatus: (newStatus: "ready" | "brewing") => void;

	welcomeText: string;
	setWelcomeText: (welcomeText: string) => void;

	error: string | null;
	setError: (error: string | null) => void;
};

export const useAppStore = create<AppState>((set, get) => ({
	/* Welcome Text */
	welcomeText: "",
	setWelcomeText: (welcomeText: string) => set({ welcomeText }),

	/* Error */
	error: null,
	setError: (error) => set({ error }),

	/* Navigation and Pages */
  screen: "dashboard",
  screenHistory: ["dashboard"],
  navigate: (screen) => set((s) => ({
    screen,
    screenHistory: [...s.screenHistory, screen],
  })),
  goBack: () => set((s) => {
    const history = s.screenHistory.slice(0, -1);
    return {
      screenHistory: history,
      screen: history.at(-1) ?? "dashboard",
    };
  }),

	/* System Status */
	status: "ready",
	setStatus: (status) => set({ status }),

	/* Config */
  config: null,
  loadConfig: async () => {
    set({ config: await getConfig() });
  },

	/* Exiting the App */
  didTryQuit: false,
  handleCtrl: (input) => {
    switch (input) {
      case "d":
        if (get().didTryQuit) return true;
        set({ didTryQuit: true });
        return false;
    }
    set({ didTryQuit: false });
    return false;
  },
}));

export const getConfig = async(): Promise<Config> => {
	const env = getEnv();
	const configData = YAML.parse(
		await Bun.file(env.CONFIG_PATH).text()
	);

	const result = ConfigSchema.safeParse(configData);
	if (!result.success) throw new Error(result.error.toString());
	return result.data;
}