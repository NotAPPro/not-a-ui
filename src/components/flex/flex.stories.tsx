import type { Meta, StoryObj } from "@storybook/react-vite";
import Flex from "./index";

const meta: Meta<typeof Flex> = {
    title: "Layout/Flex",
    component: Flex,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Flex>;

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

export const Direction: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>Row (default)</h4>
                <Flex direction="row">
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Column</h4>
                <Flex direction="column">
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Row Reverse</h4>
                <Flex direction="row-reverse">
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
        </div>
    ),
};

export const Spacing: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>XS Spacing</h4>
                <Flex spacing="xs">
                    <ExampleBox>Item 1</ExampleBox>
                    <ExampleBox>Item 2</ExampleBox>
                    <ExampleBox>Item 3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>MD Spacing (default)</h4>
                <Flex spacing="md">
                    <ExampleBox>Item 1</ExampleBox>
                    <ExampleBox>Item 2</ExampleBox>
                    <ExampleBox>Item 3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>XL Spacing</h4>
                <Flex spacing="xl">
                    <ExampleBox>Item 1</ExampleBox>
                    <ExampleBox>Item 2</ExampleBox>
                    <ExampleBox>Item 3</ExampleBox>
                </Flex>
            </div>
        </div>
    ),
};

export const Alignment: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>Align: Start</h4>
                <Flex align="start" style={{ height: "120px", border: "2px dashed #ccc" }}>
                    <ExampleBox>Short</ExampleBox>
                    <ExampleBox>Medium Height</ExampleBox>
                    <ExampleBox>
                        Tall
                        <br />
                        Content
                        <br />
                        Here
                    </ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Align: Center</h4>
                <Flex align="center" style={{ height: "120px", border: "2px dashed #ccc" }}>
                    <ExampleBox>Short</ExampleBox>
                    <ExampleBox>Medium Height</ExampleBox>
                    <ExampleBox>
                        Tall
                        <br />
                        Content
                        <br />
                        Here
                    </ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Align: End</h4>
                <Flex align="end" style={{ height: "120px", border: "2px dashed #ccc" }}>
                    <ExampleBox>Short</ExampleBox>
                    <ExampleBox>Medium Height</ExampleBox>
                    <ExampleBox>
                        Tall
                        <br />
                        Content
                        <br />
                        Here
                    </ExampleBox>
                </Flex>
            </div>
        </div>
    ),
};

export const Justify: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>Justify: Start (default)</h4>
                <Flex justify="start" style={{ width: "400px", border: "2px dashed #ccc" }}>
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Justify: Center</h4>
                <Flex justify="center" style={{ width: "400px", border: "2px dashed #ccc" }}>
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Justify: Between</h4>
                <Flex justify="between" style={{ width: "400px", border: "2px dashed #ccc" }}>
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Justify: Around</h4>
                <Flex justify="around" style={{ width: "400px", border: "2px dashed #ccc" }}>
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Flex>
            </div>
        </div>
    ),
};

export const Wrap: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>No Wrap (default)</h4>
                <Flex wrap="nowrap" style={{ width: "300px", border: "2px dashed #ccc" }}>
                    <ExampleBox>Item 1</ExampleBox>
                    <ExampleBox>Item 2</ExampleBox>
                    <ExampleBox>Item 3</ExampleBox>
                    <ExampleBox>Item 4</ExampleBox>
                    <ExampleBox>Item 5</ExampleBox>
                </Flex>
            </div>
            <div>
                <h4>Wrap</h4>
                <Flex wrap="wrap" style={{ width: "300px", border: "2px dashed #ccc" }}>
                    <ExampleBox>Item 1</ExampleBox>
                    <ExampleBox>Item 2</ExampleBox>
                    <ExampleBox>Item 3</ExampleBox>
                    <ExampleBox>Item 4</ExampleBox>
                    <ExampleBox>Item 5</ExampleBox>
                </Flex>
            </div>
        </div>
    ),
};

export const CustomSpacing: Story = {
    args: {
        spacing: 50,
        children: (
            <>
                <ExampleBox>Custom spacing (50px)</ExampleBox>
                <ExampleBox>Item 2</ExampleBox>
                <ExampleBox>Item 3</ExampleBox>
            </>
        ),
    },
};

export const ComplexExample: Story = {
    args: {
        direction: "column",
        align: "center",
        justify: "center",
        spacing: "lg",
        style: {
            height: "300px",
            width: "400px",
            border: "2px solid #333",
            borderRadius: "8px",
        },
        children: (
            <>
                <ExampleBox>Header</ExampleBox>
                <Flex direction="row" spacing="md">
                    <ExampleBox>Left</ExampleBox>
                    <ExampleBox>Right</ExampleBox>
                </Flex>
                <ExampleBox>Footer</ExampleBox>
            </>
        ),
    },
};
