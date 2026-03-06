import type { SortState } from ".";

export const sortData = <T = unknown>(array: T[], sortState: SortState) => {
    return array.sort((a, b) => {
        if (!sortState.column || !sortState.direction) return 0;

        const aValue = a[sortState.column as keyof T];
        const bValue = b[sortState.column as keyof T];

        // null/undefined の処理
        if (aValue == null && bValue == null) return 0;
        if (aValue == null) return 1;
        if (bValue == null) return -1;

        // 数値の比較
        if (typeof aValue === "number" && typeof bValue === "number") {
            return sortState.direction === "asc" ? aValue - bValue : bValue - aValue;
        }

        // 文字列の比較
        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();

        if (sortState.direction === "asc") {
            return aStr.localeCompare(bStr);
        } else {
            return bStr.localeCompare(aStr);
        }
    });
};
