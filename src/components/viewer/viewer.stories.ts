import type { Meta, StoryObj } from "@storybook/react-vite";
import Viewer from "./index";

const meta: Meta<typeof Viewer> = {
    title: "Utilities/Viewer",
    component: Viewer,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Viewer>;

export const String: Story = {
    args: {
        data: "string",
    },
};

export const Number: Story = {
    args: {
        data: 123,
    },
};

export const Boolean: Story = {
    args: {
        data: true,
    },
};

export const Null: Story = {
    args: {
        data: null,
    },
};

export const Undefined: Story = {
    args: {
        data: undefined,
    },
};

export const Object: Story = {
    args: {
        data: {
            name: "NotAPro",
        },
    },
};

export const ComplexObject: Story = {
    args: {
        data: {
            user: {
                id: 1,
                name: "NotAPro",
                email: "notapro@example.com",
                settings: {
                    theme: "dark",
                    notifications: true,
                    languages: ["ja", "en"],
                },
            },
            posts: [
                { id: 1, title: "Hello World", published: true },
                { id: 2, title: "NotAUI v1.1.0", published: false },
            ],
        },
    },
};

const now = new Date();

export const DateStory: Story = {
    args: {
        data: now,
    },
};

const regExp = /.+\.txt/g;

export const RegExp: Story = {
    args: {
        data: regExp,
    },
};

export const Array: Story = {
    args: {
        data: ["apple", "banana", "cherry", 123, true, null],
    },
};

export const ApiResponse: Story = {
    args: {
        data: {
            status: "success",
            data: {
                users: [
                    { id: 1, name: "Alice" },
                    { id: 2, name: "Bob" },
                ],
            },
            meta: {
                total: 2,
                page: 1,
                limit: 10,
            },
        },
    },
};

export const WithCopyButton: Story = {
    args: {
        data: { message: "This is copyable!" },
        copyable: true,
    },
};

export const WithLineNumbers: Story = {
    args: {
        data: {
            user: {
                id: 1,
                name: "NotAPro",
                settings: {
                    theme: "dark",
                    notifications: true,
                },
            },
        },
        showLineNumbers: true,
    },
};

export const WithBothFeatures: Story = {
    args: {
        data: { message: "Both copyable and line numbers!" },
        copyable: true,
        showLineNumbers: true,
    },
};

export const WithIndentFour: Story = {
    args: {
        indent: 4,
        data: {
            user: {
                id: 1,
                name: "NotAPro",
                settings: {
                    theme: "dark",
                    notifications: true,
                },
            },
        },
        showLineNumbers: true,
    },
};

export const WithTabIndent: Story = {
    args: {
        indent: 4,
        data: {
            user: {
                id: 1,
                name: "NotAPro",
                settings: {
                    theme: "dark",
                    notifications: true,
                },
            },
        },
        showLineNumbers: true,
    },
};
