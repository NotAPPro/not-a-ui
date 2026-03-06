import type { Color, Size } from "@/types/types";
import { cn } from "@utils/classNames";
import "./spinner.css";
import type { FC } from "react";

export interface SpinnerProps {
    size?: Size | number;
    color?: Color;
    variant?: "circle" | "dots" | "bars" | "pulse";
    speed?: "slow" | "normal" | "fast";
    className?: string;
}

const Spinner: FC<SpinnerProps> = ({
    size = "md",
    color = "primary",
    variant = "circle",
    speed = "normal",
    className,
}: SpinnerProps) => {
    const sizeValue = typeof size === "number" ? `${size}px` : undefined;

    if (variant === "dots") {
        return (
            <div
                className={cn(
                    "spinner",
                    `spinner-dots`,
                    typeof size === "string" && `spinner-${size}`,
                    `spinner-${color}`,
                    `spinner-${speed}`,
                    className
                )}
            >
                <div className="spinner-dot" />
                <div className="spinner-dot" />
                <div className="spinner-dot" />
            </div>
        );
    }
    if (variant === "bars") {
        return (
            <div
                className={cn(
                    "spinner",
                    `spinner-bars`,
                    typeof size === "string" && `spinner-${size}`,
                    `spinner-${color}`,
                    `spinner-${speed}`,
                    className
                )}
            >
                <div className="spinner-bar" />
                <div className="spinner-bar" />
                <div className="spinner-bar" />
            </div>
        );
    }

    return (
        <div
            className={cn(
                "spinner",
                `spinner-${variant}`,
                typeof size === "string" && `spinner-${size}`,
                `spinner-${color}`,
                `spinner-${speed}`,
                className
            )}
            style={
                sizeValue
                    ? {
                          width: sizeValue,
                          height: sizeValue,
                      }
                    : undefined
            }
        />
    );
};

export default Spinner;
