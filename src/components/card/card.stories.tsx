import type { Meta, StoryObj } from "@storybook/react-vite";
import Card from ".";

const meta: Meta<typeof Card> = {
    title: "Display/Card",
    component: Card,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
    args: {
        children: (
            <>
                <Card.Header>カードタイトル</Card.Header>
                <Card.Body>これはカードの中身です。</Card.Body>
            </>
        ),
    },
};
