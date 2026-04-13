import chalk from "chalk";
import { Text } from "ink";
import type React from "react";
import { useEffect, useState } from "react";

const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
	s /= 100; l /= 100;
	const k = (n: number) => (n + h / 30) % 12;
	const a = s * Math.min(l, 1 - l);
	const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
	return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
};

type ShimmerTextProps = {
	text: string;
	hue?: number;         // 0–360, default 220
	saturation?: number;  // 0–100, default 30
	lightness?: number;   // 0–100, dim baseline, default 40
	shimmerBrightnessOffset?: number;  // added to lightness at peak, default 30
	speed?: number;       // ms per step, default 60
};

const ShimmerChars: React.FC<ShimmerTextProps & { wavePos: number }> = ({
	text, wavePos, hue = 220, saturation = 30, lightness = 40, shimmerBrightnessOffset = 30,
}) => {
	const window = Math.max(2, Math.round(text.length * 0.35));
	const peak = Math.min(100, lightness + shimmerBrightnessOffset);
	return (
		<Text>
			{text.split("").map((char, i) => {
				const dist = Math.abs(i - wavePos);
				const l = dist >= window
					? lightness
					: Math.round(lightness + (peak - lightness) * (1 - dist / window));
				const [r, g, b] = hslToRgb(hue, saturation, l);
				return <Text key={i}>{chalk.rgb(r, g, b)(char)}</Text>;
			})}
		</Text>
	);
};

export const ShimmerText: React.FC<ShimmerTextProps> = (props) => {
	const [wavePos, setWavePos] = useState(0);
	const { text, speed = 60 } = props;

	useEffect(() => {
		const len = text.length;
		const interval = setInterval(() => setWavePos((p) => (p + 1) % (len + 12)), speed);
		return () => clearInterval(interval);
	}, [text, speed]);

	return <ShimmerChars {...props} wavePos={wavePos} />;
};

type HighlightedTextProps = ShimmerTextProps & { text: string };

export const HighlightedText: React.FC<HighlightedTextProps> = ({ text, ...shimmerProps }) => {
	const parts = text.split(/(\[[^\]]+\])/g);
	return (
		<Text>
			{parts.map((part, i) =>
				part.startsWith("[") && part.endsWith("]")
					? <ShimmerText key={i} {...shimmerProps} text={part.slice(1, -1)} />
					: <Text key={i}>{part}</Text>
			)}
		</Text>
	);
};
