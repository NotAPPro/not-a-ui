import type { Meta, StoryObj } from "@storybook/react-vite";
import ColorPicker from ".";

const meta: Meta<typeof ColorPicker> = {
    title: "Form/ColorPicker",
    component: ColorPicker,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {},
};

export default meta;
type Story = StoryObj<typeof ColorPicker>;

export const Default: Story = {
    args: {
        defaultValue: "#ff0000",
    },
};

export const ControlledValue: Story = {
    args: {
        value: "#ff0000",
    },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        disabled: true,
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
