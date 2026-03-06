"use client"; // このUIプロジェクトはNext.jsを導入していないが、Next.jsで使うやつがいるかもしれないから。

import { cn } from "@utils/classNames";
import "./viewer.css";
import { formatData } from "./formatData";
import Button from "@components/button";
import { useState, type FC } from "react";

export interface ViewerProps {
    data: unknown; // 表示するデータ
    showLineNumbers?: boolean; // 行番号表示
    indent?: number | "tab"; // インデント
    copyable?: boolean; // コピーボタン
    className?: string;
}

const Viewer: FC<ViewerProps> = ({
    data,
    copyable = false,
    showLineNumbers = false,
    indent = 2,
    className,
}: ViewerProps) => {
    // TODO: collapsible, expandLevel, searchable は今後実装予定
    const formattedData = formatData(data, indent);
    const [isCopied, setIsCopied] = useState<boolean>(false);

    const handleCopy = async () => {
        if (!isCopied) {
            try {
                await navigator.clipboard.writeText(formattedData);
                setIsCopied(true);
                setTimeout(() => {
                    setIsCopied(false);
                }, 3000);
            } catch (error) {
                console.error("Failed to copy:", error);
            }
        }
    };

    return (
        <div className={cn("viewer-container", className)}>
            {copyable && (
                <Button
                    className="viewer-copy-button"
                    onClick={handleCopy}
                    label={isCopied ? "Copied" : "Copy"}
                    iconRight={isCopied ? "✔︎" : ""}
                    variant="solid"
                    color="primary"
                />
            )}
            <pre className={cn("viewer", showLineNumbers && "show-line-number")}>
                {formattedData.split("\n").map((line, i) => (
                    <div key={i} className="line">
                        {line}
                    </div>
                ))}
            </pre>
        </div>
    );
};

export default Viewer;
