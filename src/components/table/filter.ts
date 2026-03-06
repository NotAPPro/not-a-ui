import type { FilterState } from ".";

// データをフィルタリング
export const filterData = <T = unknown>(data: T[], filterState: FilterState) =>
    data.filter((row) => {
        return Object.entries(filterState).every(([columnKey, filterValue]) => {
            if (!filterValue) return true; // 空の場合はフィルタしない

            const cellValue = row[columnKey as keyof T];
            const cellString = String(cellValue ?? "").toLowerCase();
            const filterString = filterValue.toLowerCase();

            return cellString.includes(filterString);
        });
    });
