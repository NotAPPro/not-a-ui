import type { Meta, StoryObj } from "@storybook/react-vite";
import Breadcrumb from ".";

const meta: Meta<typeof Breadcrumb> = {
    title: "Navigation/Breadcrumb",
    component: Breadcrumb,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
    args: {
        maxItems: 10,
        items: [
            {
                label: "user",
                href: "/user",
            },
            {
                label: "settings",
            },
            {
                label: "disabled",
                disabled: true,
                href: "/disabled",
            },
        ],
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

export const Separator: Story = {
    args: {
        ...Default.args,
        separator: "and",
    },
};
