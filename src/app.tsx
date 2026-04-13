import { Box, Text, useApp, useInput } from "ink";
import type React from "react";
import { useEffect } from "react";
import { useAppStore } from "@lib/store";
import { Dashboard, OrderMenu, ConfirmTweak, Brewing, EmergencyStopModal, PostBrew } from "@src/screens";
import { Actions } from "@components/actions";
import { Header } from "@components/header";

const getWelcomeText = async(): Promise<string> => {
	return "ok"
}

export const App: React.FC = () => {
	const { handleCtrl, config, loadConfig, screen, setWelcomeText, error, setError } = useAppStore();
  const { exit } = useApp();

  useInput((input, key) => {
		if (key.ctrl && handleCtrl(input)) exit();
	});

	useEffect(() => {
		loadConfig()
			.catch((e: unknown) => setError(String(e)));

		getWelcomeText()
			.then(setWelcomeText)
			.catch((e: unknown) => setError(String(e)));
	}, []);

	if (!config) return <Box height={process.stdout.rows}><Text dimColor>Loading...</Text></Box>;

	const currentScreen = {
		dashboard: <Dashboard />,
		order: <OrderMenu />,
		confirm: <ConfirmTweak />,
		brewing: <Brewing />,
		"emergency-stop": <EmergencyStopModal />,
		"post-brew": <PostBrew />,
	}[screen];

  return (
    <Box height={process.stdout.rows} flexDirection="column" paddingBottom={1}>
			{error && <Text color="red">{error}</Text>}
      <Header name="Espresso ☕" />
      <Box flexGrow={1}>{currentScreen}</Box>
      <Actions />
    </Box>
  );
}