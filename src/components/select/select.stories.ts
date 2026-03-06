import type { Meta, StoryObj } from "@storybook/react-vite";
import Select from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof Select> = {
    title: "Form/Select",
    component: Select,
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
        options: [
            { label: "選択してください", value: "" },
            { label: "オプションA", value: "a" },
            { label: "オプションB", value: "b" },
            { label: "オプションC", value: "c" },
        ],
    },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {};

export const WithDefaultValue: Story = {
    args: {
        defaultValue: "b",
    },
};

export const LongValue: Story = {
    args: {
        options: [
            { label: "選択してください", value: "" },
            {
                label: "あああああああああああああああああああああああああああああああああああああああああああああああああ",
                value: "long",
            },
        ],
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: "a",
    },
};
