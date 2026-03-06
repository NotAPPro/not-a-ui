import React from "react";
import "./textarea.css";
import { cn } from "@utils/classNames";
import { BothError } from "@/errors/BothError";
import type { State } from "@/types/types";

export interface TextAreaProps {
    placeholder?: string;
    defaultValue?: string;
    value?: string;
    disabled?: boolean;
    required?: boolean;
    rows?: number;
    state?: State;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const TextArea: React.FC<TextAreaProps> = ({
    placeholder = "",
    value,
    defaultValue,
    disabled = false,
    rows = 4,
    className,
    state = "default",
    required,
    onChange,
}) => {
    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("TextArea: Use either value or defaultValue, not both.");
    }

    return (
        <textarea
            className={cn("textarea", `textarea-${state}`, className)}
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            rows={rows}
            required={required}
            onChange={onChange}
        />
    );
};

export default TextArea;
