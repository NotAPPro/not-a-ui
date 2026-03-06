import type { Meta, StoryObj } from "@storybook/react-vite";
import Grid from ".";

const meta: Meta<typeof Grid> = {
    title: "Layout/Grid",
    component: Grid,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Grid>;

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
        cols: 3,
        children: (
            <>
                <ExampleBox>1</ExampleBox>
                <ExampleBox>2</ExampleBox>
                <ExampleBox>3</ExampleBox>
                <ExampleBox>4</ExampleBox>
                <ExampleBox>5</ExampleBox>
                <ExampleBox>6</ExampleBox>
            </>
        ),
    },
};

export const Columns: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>2 Columns</h4>
                <Grid cols={2}>
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                    <ExampleBox>4</ExampleBox>
                </Grid>
            </div>
            <div>
                <h4>4 Columns</h4>
                <Grid cols={4}>
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                    <ExampleBox>4</ExampleBox>
                    <ExampleBox>5</ExampleBox>
                    <ExampleBox>6</ExampleBox>
                    <ExampleBox>7</ExampleBox>
                    <ExampleBox>8</ExampleBox>
                </Grid>
            </div>
        </div>
    ),
};

export const Spacing: Story = {
    render: () => (
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div>
                <h4>XS Spacing</h4>
                <Grid cols={3} spacing="xs">
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Grid>
            </div>
            <div>
                <h4>LG Spacing</h4>
                <Grid cols={3} spacing="lg">
                    <ExampleBox>1</ExampleBox>
                    <ExampleBox>2</ExampleBox>
                    <ExampleBox>3</ExampleBox>
                </Grid>
            </div>
        </div>
    ),
};

export const CustomGrid: Story = {
    args: {
        cols: "200px 1fr 100px",
        rows: "auto auto",
        spacing: "md",
        children: (
            <>
                <ExampleBox>
                    Sidebar
                    <br />
                    200px
                </ExampleBox>
                <ExampleBox>
                    Main Content
                    <br />
                    1fr (flexible)
                </ExampleBox>
                <ExampleBox>
                    Right
                    <br />
                    100px
                </ExampleBox>
                <ExampleBox>Footer Left</ExampleBox>
                <ExampleBox>Footer Center</ExampleBox>
                <ExampleBox>Footer Right</ExampleBox>
            </>
        ),
    },
};

export const ResponsiveExample: Story = {
    args: {
        cols: "repeat(auto-fit, minmax(200px, 1fr))",
        spacing: "md",
        children: (
            <>
                <ExampleBox>Auto-fit item 1</ExampleBox>
                <ExampleBox>Auto-fit item 2</ExampleBox>
                <ExampleBox>Auto-fit item 3</ExampleBox>
                <ExampleBox>Auto-fit item 4</ExampleBox>
                <ExampleBox>Auto-fit item 5</ExampleBox>
            </>
        ),
    },
};

export const Dashboard: Story = {
    args: {
        cols: "1fr 1fr 1fr",
        rows: "auto 1fr auto",
        spacing: "lg",
        style: { height: "400px", width: "600px" },
        children: (
            <>
                <ExampleBox>Header 1</ExampleBox>
                <ExampleBox>Header 2</ExampleBox>
                <ExampleBox>Header 3</ExampleBox>
                <ExampleBox>Main Content</ExampleBox>
                <ExampleBox>Sidebar</ExampleBox>
                <ExampleBox>Chart Area</ExampleBox>
                <ExampleBox>Footer 1</ExampleBox>
                <ExampleBox>Footer 2</ExampleBox>
                <ExampleBox>Footer 3</ExampleBox>
            </>
        ),
    },
};
