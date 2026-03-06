import { cn } from "@utils/classNames";
import type { FC, ReactNode } from "react";
import "./container.css";

export interface ContainerProps {
    size?: "xs" | "sm" | "md" | "lg" | "xl" | number;
    children: ReactNode;
    className?: string;
}

const Container: FC<ContainerProps> = ({ children, size = "md", className = "" }) => {
    const sizeClass = typeof size === "number" ? undefined : `container-${size}`;

    const customStyle = typeof size === "number" ? { maxWidth: `${size}px` } : undefined;

    return (
        <div className={cn("container", sizeClass, className)} style={customStyle}>
            {children}
        </div>
    );
};

export default Container;
