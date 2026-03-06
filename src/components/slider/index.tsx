import { BothError } from "@/errors/BothError";
import { cn } from "@utils/classNames";
import "./slider.css";
import type { FC } from "react";

export interface SliderProps {
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    className?: string;
    onChange?: (value: number) => void;
}

const Slider: FC<SliderProps> = ({
    value,
    defaultValue,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    className,
    onChange,
}: SliderProps) => {
    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("Slider: Use either value or defaultValue, not both.");
    }
    return (
        <input
            type="range"
            value={value}
            defaultValue={defaultValue}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            className={cn("slider", className)}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                if (onChange) {
                    onChange(Number(e.target.value!));
                }
            }}
        />
    );
};

export default Slider;
