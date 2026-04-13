import { useAppStore } from "@lib";
import { getWeatherSummary } from "@lib/weather";
import { HighlightedText } from "@components/shimmer-text";
import { Box, Text } from "ink";
import Spinner from "ink-spinner";
import type React from "react";
import { useEffect, useState } from "react";

export const Dashboard: React.FC = () => {
	const { setError } = useAppStore();
	const [msg, setMsg] = useState<string | null>(null);

	useEffect(() => {
		(async () => {
			const summary = await getWeatherSummary()
				.catch((e: unknown) => {
					setError(String(e));
					return null;
				});
			setMsg(summary ?? "Failed to fetch weather summary.");
		})();
	}, []);

	return (
		<Box flexDirection="column" flexGrow={1}>
			<Box flexDirection="row">
				<Box
					flexGrow={1}
					borderColor="gray" borderStyle="single"
					borderBottom borderTop={false} borderRight={false} borderLeft={false}
				>
					{msg === null
						? <Text><Spinner type="dots" /> Loading weather...</Text>
						: <HighlightedText
							text={msg}
							hue={15}
							saturation={70}
							lightness={70}
							shimmerBrightnessOffset={20}
							speed={100}
						/>
					}
				</Box>
			</Box>
		</Box>
	);
};
