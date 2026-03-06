import type { Meta, StoryObj } from "@storybook/react-vite";
import Input from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof Input> = {
    title: "Form/Input",
    component: Input,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
    args: {
        placeholder: "Type something...",
    },
};

export const WithDefaultValue: Story = {
    args: {
        ...Default.args,
        defaultValue: "Hello world",
    },
};

export const ControlledValue: Story = {
    args: {
        ...Default.args,
        value: "Controlled text",
    },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        placeholder: "Can't type here...",
        disabled: true,
    },
};

export const Password: Story = {
    args: {
        ...Default.args,
        placeholder: "Enter your password",
        type: "password",
    },
};

export const Small: Story = {
    args: {
        ...Default.args,
        size: "sm",
    },
};

export const Large: Story = {
    args: {
        ...Default.args,
        size: "lg",
    },
};

export const Helper: Story = {
    args: {
        ...Default.args,
        helperText: "This is helper text.",
    },
};

export const Success: Story = {
    args: {
        ...Default.args,
        state: "success",
    },
};

export const Warning: Story = {
    args: {
        ...Default.args,
        state: "warning",
    },
};

export const Error: Story = {
    args: {
        ...Default.args,
        state: "error",
    },
};
