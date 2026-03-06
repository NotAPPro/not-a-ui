import type { Meta, StoryObj } from "@storybook/react-vite";
import FileUpload from ".";
import { fn } from "storybook/test";

const meta: Meta<typeof FileUpload> = {
    title: "Form/FileUpload",
    component: FileUpload,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    args: {
        onChange: fn(),
    },
};

export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
    args: {},
};
