import type { Size } from "@/types/types";
import { cn } from "@utils/classNames";
import "./breadcrumb.css";
import Button from "@components/button";
import type { FC } from "react";

export interface BreadcrumbItem {
    label: string;
    href?: string;
    onClick?: () => void;
    disabled?: boolean;
}

export interface BreadcrumbProps {
    items: BreadcrumbItem[];
    separator?: React.ReactNode;
    maxItems?: number; // 最大表示数（省略記号付き）
    size?: Size;
    className?: string;
}

const Breadcrumb: FC<BreadcrumbProps> = ({
    items,
    separator = "/",
    maxItems,
    size = "md",
    className,
}: BreadcrumbProps) => {
    const displayItems =
        maxItems && items.length > maxItems
            ? [...items.slice(0, 1), { label: "..." }, ...items.slice(-maxItems + 1)]
            : items;

    return (
        <nav className={cn("breadcrumb", `breadcrumb-${size}`, className)}>
            <ol className="breadcrumb-list">
                {displayItems.map((item, index) => (
                    <li key={index} className="breadcrumb-item">
                        {item.href || item.onClick ? (
                            item.href ? (
                                <a
                                    href={item.href}
                                    className={cn(
                                        "breadcrumb-link",
                                        item.disabled && "breadcrumb-disabled"
                                    )}
                                    onClick={item.disabled ? (e) => e.preventDefault() : undefined}
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <Button
                                    className={cn(
                                        "breadcrumb-button",
                                        item.disabled && "breadcrumb-disabled"
                                    )}
                                    onClick={item.onClick}
                                    disabled={item.disabled}
                                    label={item.label}
                                    variant="ghost"
                                />
                            )
                        ) : (
                            <span className="breadcrumb-current">{item.label}</span>
                        )}
                        {index < displayItems.length - 1 && (
                            <span className="breadcrumb-separator">{separator}</span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

export default Breadcrumb;
