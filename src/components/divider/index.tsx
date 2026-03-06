import { cn } from "@utils/classNames";
import "./divider.css";

export interface DividerProps {
    /** 表示方向: horizontal（デフォルト）or vertical */
    orientation?: "horizontal" | "vertical";
    className?: string;
}

const Divider: React.FC<DividerProps> = ({ orientation = "horizontal", className }) => {
    return <div className={cn("divider", `divider-${orientation}`, className)} />;
};

export default Divider;
