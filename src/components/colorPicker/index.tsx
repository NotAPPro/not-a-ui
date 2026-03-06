import { cn } from "@utils/classNames";
import "./colorPicker.css";
import { BothError } from "@/errors/BothError";
import type { Size } from "@/types/types";
import type { FC } from "react";

export interface ColorPickerProps {
    value?: string;
    defaultValue?: string;
    disabled?: boolean;
    className?: string;
    size?: Size;
    onChange?: (color: string) => void;
}

const ColorPicker: FC<ColorPickerProps> = ({
    value,
    defaultValue,
    disabled = false,
    className,
    size = "md",
    onChange,
}: ColorPickerProps) => {
    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("ColorPicker: Use either value or defaultValue, not both.");
    }

    return (
        <input
            type="color"
            className={cn("color-picker", `color-picker-${size}`, className)}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            onChange={(e) => onChange?.(e.target.value)}
        />
    );
};

export default ColorPicker;
