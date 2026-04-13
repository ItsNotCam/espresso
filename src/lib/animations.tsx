import chalk from "chalk";
import { Text } from "ink";
import type React from "react";

// --- Helpers ---

const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
	s /= 100; l /= 100;
	const k = (n: number) => (n + h / 30) % 12;
	const a = s * Math.min(l, 1 - l);
	const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
	return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
};

// --- Rainbow ---

export const RainbowText: React.FC<{ text: string; offset: number }> = ({ text, offset }) => (
	<Text>
		{text.split("").map((char, i) => {
			const hue = ((offset - i * 30) % 360 + 360) % 360;
			const [r, g, b] = hslToRgb(hue, 100, 60);
			return <Text key={i}>{chalk.rgb(r, g, b)(char)}</Text>;
		})}
	</Text>
);

