import type { Meta, StoryObj } from "@storybook/react-vite";
import RadioGroup from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof RadioGroup> = {
    title: "Form/RadioGroup",
    component: RadioGroup,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    args: {
        name: "fruit",
        options: [
            { label: "りんご", value: "apple" },
            { label: "バナナ", value: "banana" },
            { label: "ぶどう", value: "grape" },
        ],
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {};

export const WithDefaultValue: Story = {
    args: {
        defaultValue: "banana",
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: "apple",
    },
};
