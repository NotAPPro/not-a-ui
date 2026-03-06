import { cn } from "@utils/classNames";

export interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}

const CardFooter: React.FC<CardFooterProps> = ({ children, className }) => {
    return <div className={cn("card-footer", className)}>{children}</div>;
};

export default CardFooter;
