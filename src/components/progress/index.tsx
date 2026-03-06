import type { Color, Size } from "@/types/types";
import { cn } from "@utils/classNames";
import "./progress.css";
import type { FC } from "react";

export interface ProgressProps {
    value: number; // 現在値 (0-100)
    min?: number;
    max?: number;
    size?: Size;
    color?: Color;
    striped?: boolean; // ストライプ模様
    animated?: boolean; // アニメーション
    showLabel?: boolean; // パーセンテージ表示
    label?: string; // カスタムラベル
    className?: string;
}

const Progress: FC<ProgressProps> = ({
    value,
    min = 0,
    max = 100,
    color = "primary",
    size = "md",
    striped = false,
    animated = false,
    showLabel = false,
    label,
    className,
}: ProgressProps) => {
    if (min >= max) {
        throw new Error("min should be less than max.");
    }

    const clampedValue = Math.max(min, Math.min(max, value));
    const range = max - min;
    const normalizedValue = clampedValue - min;
    const percentage = (normalizedValue / range) * 100;

    const displayLabel = label || `${Math.round(percentage)}%`;

    return (
        <div className="progress-container">
            <progress
                value={percentage}
                max={100}
                className={cn(
                    "progress",
                    `progress-${color}`,
                    `progress-${size}`,
                    striped && "progress-striped",
                    animated && "progress-animated",
                    className
                )}
            >
                {displayLabel}
            </progress>
            {showLabel && (
                <span className="progress-label" style={{ left: `${percentage / 2}%` }}>
                    {displayLabel}
                </span>
            )}
        </div>
    );
};

export default Progress;
