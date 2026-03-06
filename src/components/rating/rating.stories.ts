import type { Meta, StoryObj } from "@storybook/react-vite";
import Rating from ".";

const meta: Meta<typeof Rating> = {
    title: "Data/Rating",
    component: Rating,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Rating>;

export const Default: Story = {
    args: {},
};

export const DefaultValue: Story = {
    args: {
        ...Default.args,
        defaultValue: 3,
    },
};

export const ControlledValue: Story = {
    args: {
        ...Default.args,
        value: 3,
    },
};

export const Max: Story = {
    args: {
        ...Default.args,
        max: 10,
    },
};

export const Half: Story = {
    args: {
        ...Default.args,
        precision: 0.5,
    },
};

export const Precision: Story = {
    args: {
        ...Default.args,
        precision: 0.1,
    },
};

export const Precision2: Story = {
    args: {
        ...Default.args,
        precision: 0.01,
    },
};

export const ReadOnly: Story = {
    args: {
        ...Default.args,
        value: 4.2,
        precision: 0.1,
        readOnly: true,
    },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        defaultValue: 3,
        disabled: true,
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

export const WithCallback: Story = {
    args: {
        ...Default.args,
        defaultValue: 2,
        onChange: (value: number) => console.log("Rating changed to:", value),
    },
};

export const HalfStarExample: Story = {
    args: {
        ...Default.args,
        value: 3.5,
        precision: 0.5,
        readOnly: true,
    },
};

export const DecimalExample: Story = {
    args: {
        ...Default.args,
        value: 3.7,
        precision: 0.1,
        readOnly: true,
    },
};
