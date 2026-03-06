import type { Color, Size, Variant } from "@/types/types";
import type { ButtonProps } from "@components/button";
import { cn } from "@utils/classNames";
import { cloneElement, type FC } from "react";
import "./buttonGroup.css";

export interface ButtonGroupProps {
    children: React.ReactElement<ButtonProps>[]; // typeof Button は不要
    variant?: Variant;
    color?: Color;
    size?: Size;
    orientation?: "horizontal" | "vertical";
    attached?: boolean;
    spacing?: Size | "none";
    className?: string;
}

const ButtonGroup: FC<ButtonGroupProps> = ({
    children,
    variant,
    color,
    size,
    orientation = "horizontal",
    attached = false,
    spacing = "none",
    className,
}: ButtonGroupProps) => {
    return (
        <div
            className={cn(
                "button-group",
                `button-group-${orientation}`,
                attached && "button-group-attached",
                spacing !== "none" && `button-group-spacing-${spacing}`,
                className
            )}
        >
            {children.map((child, index) =>
                cloneElement(child, {
                    key: index,
                    variant: child.props.variant || variant,
                    color: child.props.color || color,
                    size: child.props.size || size,
                    ...child.props, // 既存のpropsを保持
                })
            )}
        </div>
    );
};

export default ButtonGroup;
