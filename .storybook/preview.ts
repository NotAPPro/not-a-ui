import type { Preview } from "@storybook/react-vite";
import "../src/theme/theme.css";
import Decorator from "../src/decorator";

const preview: Preview = {
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    tags: ["autodocs"],
    decorators: [Decorator],
};

export default preview;
