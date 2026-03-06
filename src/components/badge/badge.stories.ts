import type { Meta, StoryObj } from "@storybook/react-vite";
import Badge from ".";

const meta: Meta<typeof Badge> = {
    title: "Display/Badge",
    tags: ["autodocs"],
    component: Badge,
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
    args: {
        label: "New",
    },
};

export const NumberBadge: Story = {
    args: {
        label: 12,
        color: "success",
    },
};

export const ErrorBadge: Story = {
    args: {
        label: "Error",
        color: "error",
    },
};

export const WarningBadge: Story = {
    args: {
        label: "!",
        color: "warning",
    },
};
