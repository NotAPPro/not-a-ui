/* eslint-disable no-useless-escape */
import type { ReactNode } from "react";
import type { MarkdownProps } from ".";
import Divider from "@components/divider";
import Checkbox from "@components/checkbox";

const parseInline = (text: string, props: MarkdownProps): ReactNode => {
    const parts: ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
        // エスケープ文字 \*
        const escapeMatch = remaining.match(/^\\(.)/);
        if (escapeMatch) {
            parts.push(escapeMatch[1]); // エスケープされた文字をそのまま表示
            remaining = remaining.slice(escapeMatch[0].length);
            continue;
        }

        // 画像 ![alt](url)
        const imageMatch = remaining.match(/^!\[([^\]]*)\]\(([^)]*)\)/);
        if (imageMatch) {
            parts.push(
                <img
                    key={key++}
                    src={imageMatch[2]}
                    alt={imageMatch[1]}
                    className="markdown-image"
                />
            );
            remaining = remaining.slice(imageMatch[0].length);
            continue;
        }

        // 脚注参照 [^1]
        const footnoteMatch = remaining.match(/^\[\^([^\]]+)\]/);
        if (footnoteMatch) {
            parts.push(
                <sup key={key++}>
                    <a
                        href={`#footnote-${footnoteMatch[1]}`}
                        id={`footnote-ref-${footnoteMatch[1]}`}
                        className="footnote-ref"
                    >
                        {footnoteMatch[1]}
                    </a>
                </sup>
            );
            remaining = remaining.slice(footnoteMatch[0].length);
            continue;
        }

        // リンク [text](url)
        const linkMatch = remaining.match(/^\[([^\]]*)\]\(([^)]*)\)/);
        if (linkMatch && props.enableLinks) {
            parts.push(
                <a key={key++} href={linkMatch[2]}>
                    {linkMatch[1]}
                </a>
            );
            remaining = remaining.slice(linkMatch[0].length);
            continue;
        }

        // インラインコード `code`
        const codeMatch = remaining.match(/^`([^`]*)`/);
        if (codeMatch) {
            parts.push(<code key={key++}>{codeMatch[1]}</code>);
            remaining = remaining.slice(codeMatch[0].length);
            continue;
        }

        // 取り消し線 ~~text~~
        const strikeMatch = remaining.match(/^~~(.*?)~~/);
        if (strikeMatch) {
            parts.push(<del key={key++}>{strikeMatch[1]}</del>);
            remaining = remaining.slice(strikeMatch[0].length);
            continue;
        }

        // 太字 **text**
        const boldMatch = remaining.match(/^\*\*(.*?)\*\*/);
        if (boldMatch) {
            parts.push(<b key={key++}>{boldMatch[1]}</b>);
            remaining = remaining.slice(boldMatch[0].length);
            continue;
        }

        // 斜体 *text*
        const italicMatch = remaining.match(/^\*(.*?)\*/);
        if (italicMatch) {
            parts.push(<i key={key++}>{italicMatch[1]}</i>);
            remaining = remaining.slice(italicMatch[0].length);
            continue;
        }

        // 検索パターンも更新
        const nextSpecial = remaining.search(/\\|!|\[|`|~~|\*\*|\*/);
        if (nextSpecial === -1) {
            parts.push(remaining);
            break;
        } else {
            if (nextSpecial === 0) {
                parts.push(remaining[0]);
                remaining = remaining.slice(1);
            } else {
                parts.push(remaining.slice(0, nextSpecial));
                remaining = remaining.slice(nextSpecial);
            }
        }
    }

    return parts;
};

export const parseMarkdown = (content: string, props: MarkdownProps): ReactNode => {
    const lines = content.split("\n");
    const elements: ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
        const line = lines[i];

        // コードブロック ```
        if (line.startsWith("```")) {
            const codeLines: string[] = [];
            const language = line.slice(3).trim();
            i++; // 開始行をスキップ

            while (i < lines.length && !lines[i].startsWith("```")) {
                codeLines.push(lines[i]);
                i++;
            }
            // 終了行もスキップ（i++は下で実行される）

            const codeContent = codeLines.join("\n");
            elements.push(
                <pre key={i}>
                    <code className={language ? `language-${language}` : ""}>{codeContent}</code>
                </pre>
            );
        }
        // 水平線 ---
        else if (line.match(/^(-|\*){3,}$/)) {
            elements.push(<Divider key={i} />);
        }
        // 引用 > text
        else if (line.startsWith("> ")) {
            const quoteLines: ReactNode[] = [];
            const quoteKey = i;

            while (i < lines.length && lines[i].startsWith("> ")) {
                const quoteText = lines[i].slice(2);
                quoteLines.push(parseInline(quoteText, props));
                i++;
            }
            i--; // whileループで1つ多く進むので戻す

            elements.push(<blockquote key={quoteKey}>{quoteLines}</blockquote>);
        }
        // 見出しチェック
        else if (line.startsWith("###### ")) {
            elements.push(<h6 key={i}>{parseInline(line.slice(7), props)}</h6>);
        } else if (line.startsWith("##### ")) {
            elements.push(<h5 key={i}>{parseInline(line.slice(6), props)}</h5>);
        } else if (line.startsWith("#### ")) {
            elements.push(<h4 key={i}>{parseInline(line.slice(5), props)}</h4>);
        } else if (line.startsWith("### ")) {
            elements.push(<h3 key={i}>{parseInline(line.slice(4), props)}</h3>);
        } else if (line.startsWith("## ")) {
            elements.push(<h2 key={i}>{parseInline(line.slice(3), props)}</h2>);
        } else if (line.startsWith("# ")) {
            elements.push(<h1 key={i}>{parseInline(line.slice(2), props)}</h1>);
        }
        // 箇条書きリスト
        else if (line.match(/^[\-\*] /)) {
            const listItems: ReactNode[] = [];
            const listKey = i;

            while (i < lines.length && lines[i].match(/^[\-\*] /)) {
                const item = lines[i].slice(2);
                listItems.push(<li key={i}>{parseInline(item, props)}</li>);
                i++;
            }
            i--;

            elements.push(<ul key={listKey}>{listItems}</ul>);
        }
        // 番号付きリスト
        else if (line.match(/^\d+\. /)) {
            const listItems: ReactNode[] = [];
            const listKey = i;

            while (i < lines.length && lines[i].match(/^\d+\. /)) {
                const item = lines[i].replace(/^\d+\. /, "");
                listItems.push(<li key={i}>{parseInline(item, props)}</li>);
                i++;
            }
            i--;

            elements.push(<ol key={listKey}>{listItems}</ol>);
        } else if (line.includes("|") && props.enableTables) {
            const tableRows: ReactNode[] = [];
            const tableKey = i;
            let isHeader = true;

            while (i < lines.length && lines[i].includes("|")) {
                const row = lines[i];

                // 区切り行をスキップ |-----|-----|
                if (row.match(/^\|[\s\-\|]+\|$/)) {
                    i++;
                    isHeader = false;
                    continue;
                }

                const cells = row
                    .split("|")
                    .map((cell) => cell.trim())
                    .filter((cell) => cell);
                const cellElements = cells.map((cell, index) => {
                    const content = parseInline(cell, props);
                    return isHeader ? (
                        <th key={index}>{content}</th>
                    ) : (
                        <td key={index}>{content}</td>
                    );
                });

                tableRows.push(
                    isHeader ? (
                        <thead key={i}>
                            <tr>{cellElements}</tr>
                        </thead>
                    ) : (
                        <tr key={i}>{cellElements}</tr>
                    )
                );

                i++;
                isHeader = false;
            }
            i--; // whileループで1つ多く進むので戻す

            elements.push(
                <table key={tableKey} className="table">
                    {tableRows}
                </table>
            );
        }
        // チェックボックス
        else if (line.match(/^- \[([ x])\] /)) {
            const listItems: ReactNode[] = [];
            const listKey = i;

            while (i < lines.length && lines[i].match(/^- \[([ x])\] /)) {
                const match = lines[i].match(/^- \[([ x])\] (.*)$/);
                if (match) {
                    const isChecked = match[1] === "x";
                    const itemText = match[2];
                    listItems.push(
                        <li key={i} className="checkbox-item">
                            <Checkbox checked={isChecked} readOnly className="checkbox-input" />
                            {parseInline(itemText, props)}
                        </li>
                    );
                }
                i++;
            }
            i--;

            elements.push(
                <ul key={listKey} className="checkbox-list">
                    {listItems}
                </ul>
            );
        }
        // 脚注定義 [^1]: 内容
        else if (line.match(/^\[\^([^\]]+)\]: (.*)$/)) {
            const footnoteMatch = line.match(/^\[\^([^\]]+)\]: (.*)$/);
            if (footnoteMatch) {
                const footnoteId = footnoteMatch[1];
                const footnoteContent = footnoteMatch[2];

                elements.push(
                    <div key={i} id={`footnote-${footnoteId}`} className="footnote-definition">
                        <sup>{footnoteId}</sup>: {parseInline(footnoteContent, props)}
                        <a href={`#footnote-ref-${footnoteId}`} className="footnote-backlink">
                            ↩
                        </a>
                    </div>
                );
            }
        }
        // 空行
        else if (line.trim() === "") {
            // 空行は無視
        } else {
            const paragraphContent = parseInline(line, props);
            if (line.endsWith("  ")) {
                elements.push(
                    <p key={i}>
                        {paragraphContent}
                        <br />
                    </p>
                );
            } else {
                elements.push(<p key={i}>{paragraphContent}</p>);
            }
        }
        i++;
    }

    return elements;
};
