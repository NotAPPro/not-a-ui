import { cn } from "@utils/classNames";
import "./card.css";
import CardFooter from "./footer";
import CardHeader from "./header";
import CardBody from "./body";

export interface CardProps {
    children: React.ReactNode;
    className?: string;
}

const CardRoot: React.FC<CardProps> = ({ children, className }) => {
    return <div className={cn("card", className)}>{children}</div>;
};

const Card = Object.assign(CardRoot, {
    Header: CardHeader,
    Body: CardBody,
    Footer: CardFooter,
});

export default Card;
