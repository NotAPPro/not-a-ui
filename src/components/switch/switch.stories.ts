import type { Meta, StoryObj } from "@storybook/react-vite";
import Switch from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof Switch> = {
    title: "Form/Switch",
    component: Switch,
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};

export const Checked: Story = {
    args: {
        checked: true,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultChecked: true,
    },
};
