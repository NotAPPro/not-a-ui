import { useState, type FC, type MouseEvent } from "react";
import type { Size } from "@/types/types";
import { cn } from "@utils/classNames";
import "./rating.css";
import { BothError } from "@/errors/BothError";

export interface RatingProps {
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
    max?: number;
    precision?: number;
    readOnly?: boolean;
    disabled?: boolean;
    size?: Size;
    className?: string;
}

const Rating: FC<RatingProps> = ({
    value,
    defaultValue,
    onChange,
    max = 5,
    precision = 1,
    readOnly = false,
    disabled = false,
    size = "md",
    className = "",
}: RatingProps) => {
    const [hoverValue, setHoverValue] = useState<number | null>(defaultValue || null);
    const [internalValue, setInternalValue] = useState(defaultValue);
    const currentValue = value ?? internalValue ?? 0;

    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("Rating component: Use either value or defaultValue, not both.");
    }

    const displayValue = hoverValue ?? currentValue;

    const handleMouseLeave = () => {
        setHoverValue(null);
    };

    const handleClick = (starValue: number, event: MouseEvent<HTMLDivElement>) => {
        if (readOnly || disabled) return;

        let newValue = starValue;

        if (precision < 1) {
            const rect = event.currentTarget.getBoundingClientRect();
            const percentage = (event.clientX - rect.left) / rect.width;
            const rawValue = starValue - 1 + percentage;

            newValue = Math.round(rawValue / precision) * precision;
            newValue = Math.max(precision, Math.min(newValue, starValue));
        }

        if (value === undefined) {
            setInternalValue(newValue);
        }
        onChange?.(newValue);
    };

    // 星の状態を計算
    const getStarState = (starValue: number) => {
        if (displayValue >= starValue) return "full";
        if (displayValue > starValue - 1) {
            const percentage = (displayValue - (starValue - 1)) * 100;
            return { type: "partial", percentage };
        }
        return "empty";
    };

    const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        if (readOnly || disabled) return;

        const ratingRect = event.currentTarget.getBoundingClientRect();
        const mouseX = event.clientX - ratingRect.left;

        // どの星の上にあるかを計算
        const starWidth = ratingRect.width / max;
        const starIndex = Math.floor(mouseX / starWidth);
        const starValue = Math.min(Math.max(starIndex + 1, 1), max);

        let hoverVal = starValue;

        if (precision < 1) {
            const starRect = mouseX - starIndex * starWidth;
            const percentage = starRect / starWidth;
            const rawValue = starValue - 1 + percentage;
            hoverVal = Math.round(rawValue / precision) * precision;
            hoverVal = Math.max(precision, Math.min(hoverVal, starValue));
        }

        setHoverValue(hoverVal);
    };

    return (
        <div
            className={cn("rating", `rating-${size}`, className)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {Array.from({ length: max }, (_, index) => {
                const starValue = index + 1;
                const starState = getStarState(starValue);

                return (
                    <div
                        key={index}
                        className={cn(
                            "star",
                            starState === "full" && "star-full",
                            typeof starState === "object" && "star-partial",
                            disabled && "star-disabled"
                        )}
                        style={
                            typeof starState === "object"
                                ? {
                                      ["--fill-percentage" as string]: `${starState.percentage}%`,
                                  }
                                : undefined
                        }
                        onClick={(e) => handleClick(starValue, e)}
                    />
                );
            })}
        </div>
    );
};

export default Rating;
