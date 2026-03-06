import type { Meta, StoryObj } from "@storybook/react-vite";
import Slider from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof Slider> = {
    title: "Form/Slider",
    component: Slider,
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {};

export const WithDefaultValue: Story = {
    args: {
        defaultValue: 50,
    },
};

export const MinMax: Story = {
    args: {
        value: 50,
        min: -50,
        max: 1000,
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: 50,
    },
};
