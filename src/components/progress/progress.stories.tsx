import type { Meta, StoryObj } from "@storybook/react-vite";
import Progress from ".";

const meta: Meta<typeof Progress> = {
    title: "Loading/Progress",
    component: Progress,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    decorators: [
        (Story) => (
            <div style={{ width: "300px" }}>
                {/* ← 親に幅を設定 */}
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
    args: {
        color: "default",
        value: 50,
        max: 100,
    },
};
export const Min: Story = {
    args: {
        ...Default.args,
        min: 10,
    },
};

export const Primary: Story = {
    args: {
        ...Default.args,
        color: "primary",
    },
};

export const Info: Story = {
    args: {
        ...Default.args,
        color: "info",
    },
};

export const Success: Story = {
    args: {
        ...Default.args,
        color: "success",
    },
};

export const Warning: Story = {
    args: {
        ...Default.args,
        color: "warning",
    },
};

export const Error: Story = {
    args: {
        ...Default.args,
        color: "error",
    },
};

export const Striped: Story = {
    args: {
        ...Default.args,
        striped: true,
    },
};
export const StripedPrimary: Story = {
    args: {
        ...Striped.args,
        color: "primary",
    },
};

export const StripedInfo: Story = {
    args: {
        ...Striped.args,
        color: "info",
    },
};

export const StripedSuccess: Story = {
    args: {
        ...Striped.args,
        color: "success",
    },
};

export const StripedWarning: Story = {
    args: {
        ...Striped.args,
        color: "warning",
    },
};

export const StripedError: Story = {
    args: {
        ...Striped.args,
        color: "error",
    },
};

export const Animated: Story = {
    args: {
        ...Striped.args,
        animated: true,
    },
};

export const ShowLabel: Story = {
    args: {
        ...Default.args,
        showLabel: true,
    },
};

export const ShowLabel2: Story = {
    args: {
        ...ShowLabel.args,
        value: 30,
    },
};
