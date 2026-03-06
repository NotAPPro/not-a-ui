import type { Meta, StoryObj } from "@storybook/react-vite";

import ButtonGroup from ".";
import Button from "@components/button";

const meta = {
    title: "Controls/ButtonGroup",
    component: ButtonGroup,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: [
            <Button label="a" />,
            <Button label="b" />,
            <Button label="c" />,
            <Button label="d" color="primary" />,
            <Button label="e" size="lg" />,
        ],
    },
};

export const Primary: Story = {
    args: {
        ...Default.args,
        color: "primary",
    },
};

export const Info: Story = {
    args: {
        ...Default.args,
        color: "info",
    },
};

export const Success: Story = {
    args: {
        ...Default.args,
        color: "success",
    },
};

export const Warning: Story = {
    args: {
        ...Default.args,
        color: "warning",
    },
};

export const Error: Story = {
    args: {
        ...Default.args,
        color: "error",
    },
};

export const Attached: Story = {
    args: {
        ...Default.args,
        attached: true,
        color: "primary",
    },
};

export const Vertical: Story = {
    args: {
        children: [<Button label="Top" />, <Button label="Middle" />, <Button label="Bottom" />],
        orientation: "vertical",
        color: "primary",
    },
};

export const VerticalAttached: Story = {
    args: {
        ...Vertical.args,
        attached: true,
    },
};

export const WithVariants: Story = {
    args: {
        children: [
            <Button label="Solid" variant="solid" />,
            <Button label="Outline" variant="outline" />,
            <Button label="Ghost" variant="ghost" />,
        ],
        color: "primary",
    },
};

export const NoSpacing: Story = {
    args: {
        ...Default.args,
        spacing: "none",
        color: "primary",
    },
};

export const LargeSpacing: Story = {
    args: {
        ...Default.args,
        spacing: "md",
        color: "primary",
    },
};

export const IconButtons: Story = {
    args: {
        children: [
            <Button label="左" iconLeft="←" />,
            <Button label="上" iconLeft="↑" />,
            <Button label="下" iconLeft="↓" />,
            <Button label="右" iconRight="→" />,
        ],
        attached: true,
        color: "primary",
    },
};
