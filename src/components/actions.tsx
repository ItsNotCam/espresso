import { useAppStore, type Screen } from "@lib";
import { actionShortcuts, type Action } from "@lib/actions";
import { Box, Text, useInput } from "ink";
import type React from "react";
import type { JSX } from "react";

interface ActionComponentProps {
	shortcuts: string[]
}

const ActionComponent: React.FC<ActionComponentProps> = ({ shortcuts }): JSX.Element => (
	<Box gap={2}>
		{shortcuts.map((action) =>
			<Box gap={1} key={action}>
				<Text>[{action.charAt(0)}]</Text>
				<Text dimColor italic>{action}</Text>
			</Box>)
		}
	</Box>
);

const actions: Partial<Record<Screen, Action>> = {
	dashboard: {
		component: <ActionComponent shortcuts={["order", "refresh", "quit"]} />,
		action: (store, input) => actionShortcuts(store, input),
	},
	order: {
		component: <ActionComponent shortcuts={["back", "quit"]} />,
		action: (store, input) => actionShortcuts(store, input),
	},
};

export const Actions: React.FC = () => {
	const { screen } = useAppStore();
	const current = actions[screen];

	const store = useAppStore();
	useInput((input) => { current?.action(store, input); });

	return (
		<Box borderStyle="round" borderTop borderBottom={false} borderLeft={false} borderRight={false}>
			{current ? current.component : <Text dimColor>no actions</Text>}
		</Box>
	);
};
