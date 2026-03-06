import React from "react";
import "./input.css";
import { cn } from "@utils/classNames";
import { useId } from "react";
import type { Size, State } from "@/types/types";
import { BothError } from "@/errors/BothError";

export interface InputProps {
    placeholder?: string;
    defaultValue?: string;
    value?: string;
    disabled?: boolean;
    required?: boolean;
    name?: string;
    className?: string;
    type?: React.HTMLInputTypeAttribute;
    size?: Size;
    state?: State;
    label?: string;
    helperText?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input: React.FC<InputProps> = ({
    placeholder = "",
    value,
    defaultValue,
    disabled = false,
    name,
    className,
    type = "text",
    size = "md",
    state = "default",
    label,
    helperText,
    required,
    onChange,
}) => {
    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("Input component: Use either value or defaultValue, not both.");
    }

    const classes = cn("input", className, `input-${size}`, `input-${state}`);

    const id = useId();
    const helperId = `${id}-helper`;

    return (
        <div className="input-wrapper">
            {label && (
                <label className="input-label" htmlFor={id}>
                    {label}
                </label>
            )}
            <input
                id={id}
                className={classes}
                type={type}
                name={name || type}
                placeholder={placeholder}
                value={value}
                defaultValue={defaultValue}
                disabled={disabled}
                required={required}
                onChange={onChange}
                aria-invalid={state === "error" ? true : undefined}
                aria-describedby={helperText ? helperId : undefined}
            />
            {helperText && (
                <p className="input-helper" id={helperId}>
                    {helperText}
                </p>
            )}
        </div>
    );
};

export default Input;
