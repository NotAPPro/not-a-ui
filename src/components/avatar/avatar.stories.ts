import type { Meta, StoryObj } from "@storybook/react-vite";
import Avatar from ".";

const meta: Meta<typeof Avatar> = {
    title: "Display/Avatar",
    component: Avatar,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
    args: {
        name: "NotAPro",
    },
};

export const WithImage: Story = {
    args: {
        ...Default.args,
        src: "/NotAPro.png",
    },
};

export const Large: Story = {
    args: {
        name: "S",
        size: "lg",
    },
};
