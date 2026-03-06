import { cn } from "@utils/classNames";
import "./radioGroup.css";

export interface RadioOption {
    label: string;
    value: string;
}

export interface RadioGroupProps {
    name: string;
    options: RadioOption[];
    defaultValue?: string;
    disabled?: boolean;
    className?: string;
    onChange?: (value: string) => void;
}

const RadioGroup: React.FC<RadioGroupProps> = ({
    name,
    options,
    defaultValue,
    disabled = false,
    className,
    onChange,
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange?.(e.target.value);
    };

    return (
        <div className={cn("radiogroup", className)}>
            {options.map((opt) => (
                <label key={opt.value} className="radiogroup-option">
                    <input
                        type="radio"
                        name={name}
                        value={opt.value}
                        defaultChecked={defaultValue === opt.value}
                        disabled={disabled}
                        onChange={handleChange}
                    />
                    <span className="radiogroup-label">{opt.label}</span>
                </label>
            ))}
        </div>
    );
};

export default RadioGroup;
