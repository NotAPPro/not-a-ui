import type { Meta, StoryObj } from "@storybook/react-vite";
import Container from ".";

const meta: Meta<typeof Container> = {
    title: "Layout/Container",
    component: Container,
    tags: ["autodocs"],
    parameters: {
        layout: "fullscreen",
    },
};

export default meta;
type Story = StoryObj<typeof Container>;

export const Default: Story = {
    args: {
        children: "これはコンテナの中身です。幅が制限されてセンタリングされます。",
    },
};

export const Sizes: Story = {
    render: () => (
        <div>
            <Container size="xs">
                <div>XS Container (576px)</div>
            </Container>
            <br />
            <Container size="sm">
                <div>SM Container (768px)</div>
            </Container>
            <br />
            <Container size="md">
                <div>MD Container (992px)</div>
            </Container>
            <br />
            <Container size="lg">
                <div>LG Container (1200px)</div>
            </Container>
            <br />
            <Container size="xl">
                <div>XL Container (1400px)</div>
            </Container>
        </div>
    ),
};

export const CustomSize: Story = {
    args: {
        size: 800,
        children: <div>カスタムサイズ (800px)</div>,
    },
};
