import { cn } from "@utils/classNames";
import "./alert.css";
import { useEffect, useState, type FC } from "react";
import type { Color } from "@/types/types";

export interface AlertProps {
    children: React.ReactNode;
    color?: Color;
    title?: string;
    closable?: boolean;
    autoClose?: boolean;
    duration?: number;
    onClose?: () => void;
    icon?: React.ReactNode;
    className?: string;
}

const Alert: FC<AlertProps> = ({
    children,
    color = "info",
    title,
    closable = false,
    autoClose = false,
    duration = 3000,
    onClose,
    icon,
    className,
}: AlertProps) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        if (autoClose) {
            const timer = setTimeout(() => {
                setIsVisible(false);
                setTimeout(() => {
                    onClose?.();
                }, 300); // アニメーション時間
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [autoClose, duration, onClose]);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => {
            onClose?.();
        }, 300);
    };

    if (!isVisible) return null;

    return (
        <div className={cn("alert", `alert-${color}`, className)}>
            <div className="alert-content">
                {icon && <div className="alert-icon">{icon}</div>}
                <div className="alert-body">
                    {title && <div className="alert-title">{title}</div>}
                    <div className="alert-message">{children}</div>
                </div>
            </div>
            {closable && (
                <button className="alert-close" onClick={handleClose}>
                    ×
                </button>
            )}
        </div>
    );
};

export default Alert;
