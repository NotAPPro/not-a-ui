import type { Meta, StoryObj } from "@storybook/react-vite";
import Spinner from ".";

const meta = {
    title: "Loading/Spinner",
    component: Spinner,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "radio",
            options: ["sm", "md", "lg"],
        },
    },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        variant: "circle",
        color: "primary",
    },
};

export const Large: Story = {
    args: {
        ...Default.args,
        size: "lg",
    },
};

export const Small: Story = {
    args: {
        ...Default.args,
        size: "sm",
    },
};

export const Slow: Story = {
    args: {
        ...Default.args,
        speed: "slow",
    },
};

export const Fast: Story = {
    args: {
        ...Default.args,
        speed: "fast",
    },
};

export const Dots: Story = {
    args: {
        ...Default.args,
        variant: "dots",
    },
};

export const Bars: Story = {
    args: {
        ...Default.args,
        variant: "bars",
    },
};

export const Pulse: Story = {
    args: {
        ...Default.args,
        variant: "pulse",
    },
};
