import { BothError } from "@/errors/BothError";
import { cn } from "@utils/classNames";
import "./datePicker.css";
import type { FC } from "react";

export interface DatePickerProps {
    value?: Date | string;
    defaultValue?: Date | string;
    disabled?: boolean;
    className?: string;
    placeholder?: string;
    minDate?: Date | string;
    maxDate?: Date | string;
    onChange?: (date: Date | null) => void;
}

const formatDateForInput = (date: string | Date | undefined): string | undefined => {
    if (!date) return undefined;

    if (typeof date === "string") {
        // すでに YYYY-MM-DD 形式なら、整形して返す
        const dates = date.split("-");
        const year = dates[0];
        const month = dates[1].padStart(2, "0");
        const day = dates[2].padStart(2, "0");
        const validDate = `${year}-${month}-${day}`;
        if (validDate !== date) console.warn("format is YYYY-MM-DD");
        return validDate;
    }

    // Date オブジェクトを YYYY-MM-DD に変換
    return date.toISOString().split("T")[0];
};

const DatePicker: FC<DatePickerProps> = ({
    value,
    defaultValue,
    disabled = false,
    onChange,
    className,
    placeholder,
    minDate,
    maxDate,
}: DatePickerProps) => {
    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("DatePicker: Use either value or defaultValue, not both.");
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
            let dateValue = e.target.value;

            if (dateValue) {
                const selectedDate = new Date(dateValue);
                const minDateTime = minDate ? new Date(formatDateForInput(minDate)!) : null;
                const maxDateTime = maxDate ? new Date(formatDateForInput(maxDate)!) : null;

                if (minDateTime && selectedDate < minDateTime) {
                    dateValue = formatDateForInput(minDate)!;
                } else if (maxDateTime && selectedDate > maxDateTime) {
                    dateValue = formatDateForInput(maxDate)!;
                }
            }

            onChange(dateValue ? new Date(dateValue) : null);
        }
    };

    return (
        <input
            type="date"
            className={cn("date-picker", className)}
            value={formatDateForInput(value)}
            defaultValue={formatDateForInput(defaultValue)}
            min={formatDateForInput(minDate)}
            max={formatDateForInput(maxDate)}
            placeholder={placeholder}
            disabled={disabled}
            onChange={handleChange}
        />
    );
};

export default DatePicker;
