import type { AppState } from "@lib";
import type { JSX } from "react";

export type Action = {
	component: JSX.Element;
	action: (store: AppState, input: string) => void;
};

export const actionShortcuts = (store: AppState, input: string) => {
	switch (input) {
		case "o": store.navigate("order"); break;
		case "r": break;
		case "d": store.navigate("dashboard"); break;
		case "b": store.goBack(); break;
		case "q": process.exit(0);
	}
};
