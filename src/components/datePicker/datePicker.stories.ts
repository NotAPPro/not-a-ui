import type { Meta, StoryObj } from "@storybook/react-vite";
import DatePicker from ".";

const meta: Meta<typeof DatePicker> = {
    title: "Form/DatePicker",
    component: DatePicker,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {},
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
    args: {
        defaultValue: "2025-01-01",
    },
};

export const ControlledValue: Story = {
    args: {
        value: "2025-01-01",
    },
};

export const WithMinMax: Story = {
    args: {
        defaultValue: "2025-01-15",
        minDate: "2025-01-01",
        maxDate: "2025-12-31",
    },
};

export const WithPlaceholder: Story = {
    args: {
        placeholder: "日付を選択してください",
    },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        disabled: true,
    },
};
