import type { Meta, StoryObj } from "@storybook/react-vite";
import Alert from ".";
import React from "react";
import type { Color } from "../../types/types";
import Button from "@components/button";

const meta: Meta<typeof Alert> = {
    title: "Feedback/Alert",
    component: Alert,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
    args: {
        children: "This is an info alert!",
        color: "info",
    },
};

export const WithTitle: Story = {
    args: {
        ...Default,
        children: "Your changes have been saved successfully.",
        color: "success",
        title: "Success!",
    },
};

export const AutoClose: Story = {
    args: {
        children: "This alert will disappear in 3 seconds.",
        color: "warning",
        autoClose: true,
        duration: 3000,
    },
    render: (args) => {
        const [showAlert, setShowAlert] = React.useState(false);

        return (
            <div>
                <Button label="Show Alert" onClick={() => setShowAlert(true)} />
                {showAlert && (
                    <div style={{ marginTop: "16px" }}>
                        <Alert {...args} onClose={() => setShowAlert(false)} />
                    </div>
                )}
            </div>
        );
    },
};

export const AllVariants: Story = {
    render: () => {
        const [alerts, setAlerts] = React.useState<string[]>([]);

        const showAlert = (color: string) => {
            setAlerts((prev) => [...prev, color]);
        };

        return (
            <div>
                {["info", "success", "warning", "error"].map((color) => (
                    <Button
                        key={color}
                        label={`Show ${color}`}
                        color={color as Color}
                        onClick={() => showAlert(color)}
                    />
                ))}
                {alerts.map((color, index) => (
                    <Alert
                        key={index}
                        color={color as Color}
                        autoClose
                        onClose={() => setAlerts((prev) => prev.filter((_, i) => i !== index))}
                    >
                        This is a {color} alert!
                    </Alert>
                ))}
            </div>
        );
    },
};
