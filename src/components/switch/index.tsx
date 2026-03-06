import { cn } from "@utils/classNames";
import "./switch.css";
import { BothError } from "@/errors/BothError";

export interface SwitchProps {
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Switch: React.FC<SwitchProps> = ({
    checked,
    defaultChecked,
    disabled = false,
    className,
    onChange,
}) => {
    if (checked !== undefined && defaultChecked !== undefined) {
        throw new BothError("Switch: Use either checked or defaultChecked, not both.");
    }

    return (
        <label className={cn("switch", className)}>
            <input
                type="checkbox"
                className="switch-input"
                checked={checked}
                defaultChecked={defaultChecked}
                disabled={disabled}
                onChange={onChange}
            />
            <span className="switch-slider" />
            {disabled && (
                <div className="disabled-X">
                    <span className="one"></span>
                    <span className="two"></span>
                </div>
            )}
        </label>
    );
};

export default Switch;
