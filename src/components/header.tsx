import { useAppStore } from "@lib"
import { Box, Text } from "ink"
import type React from "react"
import { useEffect, useState } from "react"

interface HeaderProps {
	name: string
}

const timeStr = (new Date().toLocaleString())

export const Header: React.FC<HeaderProps> = ({ name }) => {
	const { status } = useAppStore();

	const [time, setTime] = useState(timeStr)
	useEffect(() => {
		const interval = setInterval(() => setTime(timeStr), 1000)
		return () => { clearInterval(interval); }
	}, [])

	const deriveColorFromStatus = () => {
		switch(status) {
			case "brewing": return "yellow";
			case "ready": return "green";
		}
	}

	return (
		<Box 
			flexDirection="row" 
			justifyContent="space-between" 
			width={"100%"}
			borderBottom
			borderLeft={false}
			borderRight={false}
			borderTop={false}
			borderColor={"gray"} 
			borderStyle="single"
		>
			<Box flexDirection="row" gap={1}>
				<Text>{name} </Text>
				<Text color={deriveColorFromStatus()}>• {status}</Text>
			</Box>
			<Text dimColor>
				{time}
			</Text>
		</Box>
	)
}