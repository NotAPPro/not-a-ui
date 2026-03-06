"use client";

import { cn } from "@utils/classNames";
import { useState, type FC } from "react";
import "./table.css";
import { filterData } from "./filter";
import { sortData } from "./sort";
import { TableComponent } from "./table";

export interface TableProps<T = unknown> {
    data: T[];
    columns: ColumnDef<T>[];
    sortable?: boolean;
    filterable?: boolean;
    loading?: boolean;
    emptyMessage?: string;
    className?: string;
    onRowClick?: (row: T) => void;
    onSort?: (column: string, direction: "asc" | "desc") => void;
}

export interface ColumnDef<T> {
    key: keyof T;
    title: string;
    width?: string;
    sortable?: boolean;
    filterable?: boolean;
    render?: (value: unknown, row: T) => React.ReactNode;
}

export interface SortState {
    column: string | null;
    direction: "asc" | "desc" | null;
}

export interface FilterState {
    [key: string]: string;
}

const Table: FC<TableProps> = <T,>({
    data,
    columns,
    sortable = false,
    filterable = false,
    loading = false,
    className,
    emptyMessage = "No data available",
    onRowClick,
    onSort,
}: TableProps<T>) => {
    const [sortState, setSortState] = useState<SortState>({
        column: null,
        direction: null,
    });

    const [filterState, setFilterState] = useState<FilterState>({});

    if (!data?.length) {
        return <div className={cn("table-empty", className)}>{emptyMessage}</div>;
    }

    // データをフィルター&ソート
    const filteredSortedData = sortData(filterData(data, filterState), sortState);

    return (
        <TableComponent
            columns={columns}
            sortState={sortState}
            filterState={filterState}
            setSortState={setSortState}
            setFilterState={setFilterState}
            data={filteredSortedData}
            sortable={sortable}
            filterable={filterable}
            onRowClick={onRowClick}
            onSort={onSort}
            loading={loading}
        />
    );
};

export default Table;
