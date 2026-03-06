import type { Decorator } from "@storybook/react";
import "./utils/utils.css";
import "./utils/spacing.css";

const Decorator: Decorator = (Story) => (
    <div className="bg-background text-text p-md">
        <Story />
    </div>
);

export default Decorator;
