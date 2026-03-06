import { cn } from "@utils/classNames";
import type { CSSProperties, FC, ReactNode } from "react";
import "./grid.css";

export interface GridProps {
    cols?: number | string;
    rows?: number | string;
    spacing?: "xs" | "sm" | "md" | "lg" | "xl" | number;
    children: ReactNode;
    style?: CSSProperties;
    className?: string;
}

const Grid: FC<GridProps> = ({
    children,
    cols = "auto",
    rows = "auto",
    spacing = "md",
    className = "",
    style = {},
}) => {
    const spacingClass = typeof spacing === "number" ? undefined : `grid-spacing-${spacing}`;

    const gridStyle: CSSProperties = {
        gridTemplateColumns: typeof cols === "number" ? `repeat(${cols}, 1fr)` : cols,
        gridTemplateRows: typeof rows === "number" ? `repeat(${rows}, 1fr)` : rows,
        ...(typeof spacing === "number" ? { gap: `${spacing}px` } : {}),
        ...style,
    };

    return (
        <div className={cn("grid", spacingClass, className)} style={gridStyle}>
            {children}
        </div>
    );
};

export default Grid;
