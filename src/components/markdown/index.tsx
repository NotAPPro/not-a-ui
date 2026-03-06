import { cn } from "@utils/classNames";
import { useMemo, type FC } from "react";
import { parseMarkdown } from "./parseMarkdown";
import "./markdown.css";
import "../table/table.css";

export interface MarkdownProps {
    content: string; // マークダウンテキスト
    className?: string;
    enableCodeHighlight?: boolean;
    enableTables?: boolean;
    enableLinks?: boolean;
    sanitize?: boolean;
}

const Markdown: FC<MarkdownProps> = (props) => {
    // デフォルト値を設定
    const {
        content,
        className,
        enableCodeHighlight = true,
        enableTables = true,
        enableLinks = true,
        sanitize,
    } = props;
    // マークダウンをHTMLに変換
    const htmlContent = useMemo(() => {
        return parseMarkdown(content, {
            content,
            enableCodeHighlight,
            enableTables,
            enableLinks,
            sanitize,
        });
    }, [content, enableCodeHighlight, enableTables, enableLinks, sanitize]);

    return <div className={cn("markdown", className)}>{htmlContent}</div>;
};

export default Markdown;
