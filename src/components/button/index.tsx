import React, { type FC } from "react";
import "./button.css";
import { cn } from "@utils/classNames";
import type { Color, Size, Variant } from "@/types/types";

export interface ButtonProps {
    label?: string;
    onClick?: () => void;
    variant?: Variant;
    color?: Color;
    type?: "submit" | "reset" | "button";
    size?: Size;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    className?: string;
    disabled?: boolean;
}

const Button: FC<ButtonProps> = ({
    label,
    onClick,
    variant = "solid",
    color = "default",
    size = "md",
    iconLeft,
    iconRight,
    type = "button",
    disabled = false,
    className,
}: ButtonProps) => {
    const classes = cn(
        "button",
        `button-${variant}`,
        `button-${color}`,
        `button-${size}`,
        className
    );

    return (
        <button className={classes} onClick={onClick} disabled={disabled} type={type}>
            {iconLeft && <span className="button-icon-left">{iconLeft}</span>}
            {label}
            {iconRight && <span className="button-icon-right">{iconRight}</span>}
        </button>
    );
};

export default Button;
