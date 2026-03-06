import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactForm } from "./contactForm";

const meta: Meta<typeof ContactForm> = {
    title: "Examples/ContactForm",
    component: ContactForm,
    parameters: {
        layout: "centered",
    },
    tags: [],
};

export default meta;
type Story = StoryObj<typeof ContactForm>;

export const Default: Story = {};
