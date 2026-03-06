import { cn } from "@utils/classNames";

export interface CardBodyProps {
    children: React.ReactNode;
    className?: string;
}

const CardBody: React.FC<CardBodyProps> = ({ children, className }) => {
    return <div className={cn("card-body", className)}>{children}</div>;
};

export default CardBody;
