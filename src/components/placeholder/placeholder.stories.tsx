import type { Meta, StoryObj } from "@storybook/react-vite";
import Placeholder from ".";

const meta: Meta<typeof Placeholder> = {
    title: "Loading/Placeholder",
    component: Placeholder,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    argTypes: {
        variant: {
            control: "radio",
            options: ["text", "circular", "rectangular", "rounded"],
        },
    },
};

export default meta;
type Story = StoryObj<typeof Placeholder>;

export const Default: Story = {
    args: {
        width: 15,
    },
};

export const MultipleLines: Story = {
    args: {
        lines: 3,
        width: "100%",
    },
};

export const Circular: Story = {
    args: {
        variant: "circular",
        size: "lg",
    },
};

export const Card: Story = {
    render: () => (
        <div style={{ width: "300px", padding: "16px" }}>
            <Placeholder variant="rectangular" width="100%" size="lg" />
            <Placeholder variant="text" lines={2} width="100%" />
            <Placeholder variant="text" width="60%" />
        </div>
    ),
};

export const Pulse: Story = {
    args: {
        lines: 3,
        animation: "pulse",
        width: "100%",
    },
};

export const Stripe: Story = {
    args: {
        lines: 2,
        animation: "stripe",
        width: "100%",
    },
};

export const UserCard: Story = {
    render: () => (
        <div style={{ width: "300px", padding: "16px", display: "flex", gap: "12px" }}>
            <Placeholder variant="circular" size="lg" animation="pulse" />
            <div style={{ flex: 1 }}>
                <Placeholder variant="text" width="80%" animation="pulse" />
                <Placeholder variant="text" width="60%" animation="pulse" />
            </div>
        </div>
    ),
};
