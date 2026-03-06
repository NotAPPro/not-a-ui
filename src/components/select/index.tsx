import { cn } from "@utils/classNames";
import "./select.css";
import { BothError } from "@/errors/BothError";

export interface SelectOption {
    label: string;
    value: string;
}

export interface SelectProps {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    disabled?: boolean;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select: React.FC<SelectProps> = ({
    options,
    value,
    defaultValue,
    disabled = false,
    className,
    onChange,
}) => {
    if (value !== undefined && defaultValue !== undefined) {
        throw new BothError("Select: Use either value or defaultValue, not both.");
    }

    return (
        <select
            className={cn("select", className)}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            onChange={onChange}
        >
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    );
};

export default Select;
