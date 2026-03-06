import { cn } from "@utils/classNames";
import type { CSSProperties, FC, ReactNode } from "react";
import type { Align, Justify } from "@/types/types";
import "./stack.css";

export interface StackProps {
    spacing?: "xs" | "sm" | "md" | "lg" | "xl" | number;
    align?: Align;
    justify?: Justify;
    children: ReactNode;
    style?: CSSProperties;
    className?: string;
}

const Stack: FC<StackProps> = ({
    children,
    spacing = "md",
    align = "stretch",
    justify = "center",
    className = "",
    style = {},
}) => {
    const spacingClass = typeof spacing === "number" ? undefined : `stack-spacing-${spacing}`;
    const alignClass = `stack-align-${align}`;
    const justifyClass = `stack-justify-${justify}`;

    const customStyle = typeof spacing === "number" ? { gap: `${spacing}px` } : undefined;

    return (
        <div
            className={cn("stack", spacingClass, alignClass, justifyClass, className)}
            style={{ ...style, ...customStyle }}
        >
            {children}
        </div>
    );
};

export default Stack;
