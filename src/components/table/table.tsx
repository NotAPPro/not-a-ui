import { cn } from "@utils/classNames";
import type { ColumnDef, FilterState, SortState } from ".";
import { TableHeader } from "./header";
import { TableBody } from "./body";

interface Props<T = unknown> {
    loading?: boolean;
    columns: ColumnDef<T>[];
    className?: string;
    sortState: SortState;
    filterState: FilterState;
    setSortState: React.Dispatch<React.SetStateAction<SortState>>;
    setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
    sortable?: boolean;
    filterable?: boolean;
    onSort?: (column: string, direction: "asc" | "desc") => void;
    data: T[];
    onRowClick?: (row: T) => void;
}

export const TableComponent = <T = unknown,>({
    loading = false,
    sortable = false,
    filterable = false,
    columns,
    className = "",
    sortState,
    filterState,
    setSortState,
    setFilterState,
    onSort,
    onRowClick,
    data,
}: Props<T>) => {
    // ソート処理
    const handleSort = <T = unknown,>(column: ColumnDef<T>) => {
        if (!sortable && !column.sortable) return;

        const columnKey = String(column.key);
        let newDirection: "asc" | "desc" = "asc";

        if (sortState.column === columnKey) {
            if (sortState.direction === "asc") {
                newDirection = "desc";
            } else if (sortState.direction === "desc") {
                // 3回目のクリックでソートをクリア
                setSortState({ column: null, direction: null });
                return;
            }
        }

        setSortState({ column: columnKey, direction: newDirection });
        onSort?.(columnKey, newDirection);
    };

    const handleFilter = (columnKey: string, value: string) => {
        setFilterState((prev) => ({
            ...prev,
            [columnKey]: value,
        }));
    };

    return (
        <div className="table-container">
            <table className={cn("table", loading && "loading", className)}>
                <TableHeader
                    columns={columns}
                    sortable={sortable}
                    filterable={filterable}
                    sortState={sortState}
                    filterState={filterState}
                    onSort={handleSort}
                    onFilter={handleFilter}
                />
                <TableBody data={data} columns={columns} onRowClick={onRowClick} />
            </table>
        </div>
    );
};
