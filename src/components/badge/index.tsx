import { cn } from "@utils/classNames";
import "./badge.css";
import type { Color } from "@/types/types";

export interface BadgeProps {
    label: string | number;
    color?: Color;
    className?: string;
}

const Badge: React.FC<BadgeProps> = ({ label, color = "default", className }) => {
    return <span className={cn("badge", `badge-${color}`, className)}>{label}</span>;
};

export default Badge;
