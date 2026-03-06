import type { Meta, StoryObj } from "@storybook/react-vite";

import { fn } from "storybook/test";

import Button from ".";

const meta = {
    title: "Controls/Button",
    component: Button,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Outline: Story = {
    args: {
        label: "Outline",
        variant: "outline",
        color: "primary",
    },
};

export const Ghost: Story = {
    args: {
        label: "Ghost",
        variant: "ghost",
        color: "error",
    },
};

export const WithIcons: Story = {
    args: {
        label: "With Icon",
        color: "success",
        iconLeft: "🍀",
        iconRight: "➡️",
    },
};

export const Large: Story = {
    args: {
        size: "lg",
        label: "Large Button",
    },
};

export const Small: Story = {
    args: {
        size: "sm",
        label: "Small Button",
    },
};
