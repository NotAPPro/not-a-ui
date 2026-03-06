import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../index";

const meta: Meta<typeof Stack> = {
    title: "Layout/Stack",
    component: Stack,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Stack>;

const ExampleBox = ({ children }: { children: React.ReactNode }) => (
    <div
        style={{
            backgroundColor: "var(--color-text)",
            color: "var(--color-background)",
            padding: "1rem",
            borderRadius: "4px",
            border: "1px solid #ddd",
        }}
    >
        {children}
    </div>
);

export const Default: Story = {
    args: {
        children: (
            <>
                <ExampleBox>Item 1</ExampleBox>
                <ExampleBox>Item 2</ExampleBox>
                <ExampleBox>Item 3</ExampleBox>
            </>
        ),
    },
};

export const Spacing: Story = {
    render: () => (
        <div style={{ display: "flex", gap: "2rem" }}>
            <Stack spacing="xs">
                <ExampleBox>XS Spacing</ExampleBox>
                <ExampleBox>Item 2</ExampleBox>
                <ExampleBox>Item 3</ExampleBox>
            </Stack>
            <Stack spacing="sm">
                <ExampleBox>SM Spacing</ExampleBox>
                <ExampleBox>Item 2</ExampleBox>
                <ExampleBox>Item 3</ExampleBox>
            </Stack>
            <Stack spacing="lg">
                <ExampleBox>LG Spacing</ExampleBox>
                <ExampleBox>Item 2</ExampleBox>
                <ExampleBox>Item 3</ExampleBox>
            </Stack>
        </div>
    ),
};

export const Alignment: Story = {
    render: () => (
        <div style={{ display: "flex", gap: "2rem" }}>
            <Stack
                align="start"
                style={{ width: "200px", height: "300px", border: "2px dashed #ccc" }}
            >
                <ExampleBox>Start</ExampleBox>
                <ExampleBox>Aligned</ExampleBox>
            </Stack>
            <Stack
                align="center"
                style={{ width: "200px", height: "300px", border: "2px dashed #ccc" }}
            >
                <ExampleBox>Center</ExampleBox>
                <ExampleBox>Aligned</ExampleBox>
            </Stack>
            <Stack
                align="end"
                style={{ width: "200px", height: "300px", border: "2px dashed #ccc" }}
            >
                <ExampleBox>End</ExampleBox>
                <ExampleBox>Aligned</ExampleBox>
            </Stack>
        </div>
    ),
};

export const CustomSpacing: Story = {
    args: {
        spacing: 32,
        children: (
            <>
                <ExampleBox>Custom spacing (32px)</ExampleBox>
                <ExampleBox>Item 2</ExampleBox>
                <ExampleBox>Item 3</ExampleBox>
            </>
        ),
    },
};
