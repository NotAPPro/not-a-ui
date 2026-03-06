import { cn } from "@utils/classNames";
import Input from "@components/input";
import type { ColumnDef, FilterState, SortState } from ".";

interface TableHeaderProps<T> {
    columns: ColumnDef<T>[];
    sortState: SortState;
    filterState: FilterState;
    sortable?: boolean;
    filterable?: boolean;
    onSort: (column: ColumnDef<T>) => void;
    onFilter: (columnKey: string, value: string) => void;
}

export const TableHeader = <T,>({
    columns,
    sortState,
    filterState,
    sortable = false,
    filterable = false,
    onSort,
    onFilter,
}: TableHeaderProps<T>) => {
    const isSortable = (column: ColumnDef<T>) => sortable || column.sortable;
    const isFilterable = (column: ColumnDef<T>) => filterable || column.filterable;

    const getSortClass = (column: ColumnDef<T>) => {
        const columnKey = String(column.key);
        if (sortState.column !== columnKey) return "";
        return sortState.direction === "asc" ? "sort-asc" : "sort-desc";
    };

    return (
        <thead>
            <tr>
                {columns.map((column) => (
                    <th
                        key={String(column.key)}
                        style={{ width: column.width }}
                        className={cn(isSortable(column) && "sortable", getSortClass(column))}
                        onClick={() => isSortable(column) && onSort(column)}
                    >
                        {column.title}
                    </th>
                ))}
            </tr>
            {/* フィルタ行 */}
            {(filterable || columns.some((col) => col.filterable)) && (
                <tr className="filter-row">
                    {columns.map((column) => (
                        <th key={`filter-${String(column.key)}`}>
                            {isFilterable(column) && (
                                <Input
                                    placeholder={`Filter ${column.title}`}
                                    value={filterState[String(column.key)] || ""}
                                    onChange={(e) => onFilter(String(column.key), e.target.value)}
                                    className="filter-input"
                                />
                            )}
                        </th>
                    ))}
                </tr>
            )}
        </thead>
    );
};
