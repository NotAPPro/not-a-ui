import { cn } from "@utils/classNames";
import "./placeholder.css";
import type { Size } from "@/types/types";
import type { FC } from "react";

export interface PlaceholderProps {
    variant?: "text" | "circular" | "rectangular" | "rounded";
    width?: string | number;
    size?: Size;
    lines?: number;
    animation?: "none" | "pulse" | "stripe";
    className?: string;
}

const Placeholder: FC<PlaceholderProps> = ({
    variant = "text",
    width,
    size = "md",
    lines = 1,
    animation = "none",
    className,
}: PlaceholderProps) => {
    return (
        <div className="placeholder">
            {Array(lines)
                .fill(0)
                .map((_, index) => {
                    return (
                        <div
                            key={index}
                            className={cn(
                                "placeholder-line",
                                `placeholder-${variant}`,
                                `placeholder-${size}`,
                                animation !== "none" && `placeholder-${animation}`,
                                className
                            )}
                            style={{ width: typeof width === "number" ? width + "em" : width }}
                        />
                    );
                })}
        </div>
    );
};

export default Placeholder;
