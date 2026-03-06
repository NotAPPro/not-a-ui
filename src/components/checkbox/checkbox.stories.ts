import type { Meta, StoryObj } from "@storybook/react-vite";
import Checkbox from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof Checkbox> = {
    title: "Form/Checkbox",
    component: Checkbox,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
    args: {
        label: "I agree to the terms",
    },
};

export const Checked: Story = {
    args: {
        label: "Already checked",
        checked: true,
    },
};

export const Disabled: Story = {
    args: {
        label: "Disabled checkbox",
        disabled: true,
    },
};
