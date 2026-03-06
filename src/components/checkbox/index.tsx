import React from "react";
import "./checkbox.css";
import { cn } from "@utils/classNames";
import { BothError } from "@/errors/BothError";

export interface CheckboxProps {
    label?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
    label,
    checked,
    defaultChecked,
    disabled = false,
    readOnly = false,
    className,
    onChange,
}) => {
    if (checked !== undefined && defaultChecked !== undefined) {
        throw new BothError("Checkbox: Use either checked or defaultChecked, not both.");
    }

    return (
        <label className={cn("checkbox", disabled ? "checkbox-disabled" : "", className)}>
            <input
                type="checkbox"
                className="checkbox-input"
                checked={checked}
                defaultChecked={defaultChecked}
                readOnly={readOnly}
                disabled={disabled}
                onChange={onChange}
            />
            <span className="checkbox-box" />
            {label && <span className="checkbox-label">{label}</span>}
        </label>
    );
};

export default Checkbox;
