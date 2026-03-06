import type { Meta, StoryObj } from "@storybook/react-vite";
import TextArea from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof TextArea> = {
    title: "Form/TextArea",
    component: TextArea,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof TextArea>;

export const Default: Story = {
    args: {
        placeholder: "Enter your message...",
    },
};

export const WithDefaultValue: Story = {
    args: {
        defaultValue: "This is pre-filled content.",
    },
};

export const Disabled: Story = {
    args: {
        placeholder: "Disabled textarea",
        disabled: true,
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
