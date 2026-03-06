export const formatData = (
    data: unknown,
    indent: number | "tab" = 2,
    currentLevel: number = 0
): string => {
    const getIndent = (level: number) => {
        if (indent === "tab") {
            return "\t".repeat(level);
        }
        return " ".repeat(level * indent);
    };

    if (data === null) return "null";
    if (data === undefined) return "undefined";
    if (typeof data === "boolean") return String(data);
    if (typeof data === "number") return String(data);
    if (typeof data === "string") return `"${data}"`;
    if (data instanceof Date) {
        return `Date("${data.toISOString()}")`;
    }
    if (data instanceof RegExp) {
        return `/${data.source}/${data.flags}`;
    }
    if (data instanceof Array) {
        if (data.length === 0) return "[]";
        const items = [];
        for (const item of data) {
            items.push(
                `${getIndent(currentLevel + 1)}${formatData(item, indent, currentLevel + 1)}`
            );
        }
        return `[\n${items.join(",\n")}\n${getIndent(currentLevel)}]`;
    }
    if (typeof data === "object") {
        const data_ = data as Record<string, unknown>;
        const keys = Object.keys(data_);
        if (keys.length === 0) return "{}";

        const pairs = [];
        for (const [key, value] of Object.entries(data_)) {
            pairs.push(
                `${getIndent(currentLevel + 1)}"${key}": ${formatData(
                    value,
                    indent,
                    currentLevel + 1
                )}`
            );
        }
        return `{\n${pairs.join(",\n")}\n${getIndent(currentLevel)}}`;
    }
    return String(data);
};
