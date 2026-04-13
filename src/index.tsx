import { render } from "ink";
import { App } from "@src/app";

const { waitUntilExit } = render(<App />, { alternateScreen: true, exitOnCtrlC: false });
waitUntilExit().then(() => process.exit(0));
