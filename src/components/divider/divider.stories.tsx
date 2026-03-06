import type { Meta, StoryObj } from "@storybook/react-vite";
import Divider from ".";

const meta: Meta<typeof Divider> = {
    title: "Display/Divider",
    component: Divider,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    argTypes: {
        orientation: {
            type: "string",
            control: "radio",
            options: ["horizontal", "vertical"],
        },
    },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
    args: {
        orientation: "horizontal",
    },
    render: (args) => (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 100 }}>
            <span>上</span>
            <Divider {...args} />
            <span>下</span>
        </div>
    ),
};

export const Vertical: Story = {
    args: {
        orientation: "vertical",
    },
    render: (args) => (
        <div style={{ display: "flex", alignItems: "center", height: 100 }}>
            <span>左</span>
            <Divider {...args} />
            <span>右</span>
        </div>
    ),
};
