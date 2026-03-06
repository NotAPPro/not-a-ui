import { cn } from "@utils/classNames";
import type { CSSProperties, FC, ReactNode } from "react";
import type { Align, Justify } from "@/types/types";
import "./flex.css";

export interface FlexProps {
    direction?: "row" | "row-reverse" | "column" | "column-reverse";
    spacing?: "xs" | "sm" | "md" | "lg" | "xl" | number;
    align?: Align;
    justify?: Justify;
    wrap?: "nowrap" | "wrap" | "wrap-reverse";
    children: ReactNode;
    style?: CSSProperties;
    className?: string;
}

const Flex: FC<FlexProps> = ({
    children,
    direction = "row",
    spacing = "md",
    align = "stretch",
    justify = "start",
    wrap = "nowrap",
    className = "",
    style = {},
}) => {
    const directionClass = `flex-direction-${direction}`;
    const spacingClass = typeof spacing === "number" ? undefined : `flex-spacing-${spacing}`;
    const alignClass = `flex-align-${align}`;
    const justifyClass = `flex-justify-${justify}`;
    const wrapClass = `flex-wrap-${wrap}`;

    const customStyle = typeof spacing === "number" ? { gap: `${spacing}px` } : undefined;

    return (
        <div
            className={cn(
                "flex",
                directionClass,
                spacingClass,
                alignClass,
                justifyClass,
                wrapClass,
                className
            )}
            style={{ ...style, ...customStyle }}
        >
            {children}
        </div>
    );
};

export default Flex;
