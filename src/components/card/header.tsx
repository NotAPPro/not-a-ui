import { cn } from "@utils/classNames";

export interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

const CardHeader: React.FC<CardHeaderProps> = ({ children, className }) => {
    return <div className={cn("card-header", className)}>{children}</div>;
};

export default CardHeader;
