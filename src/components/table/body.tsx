import type { ColumnDef } from ".";

interface TableBodyProps<T> {
    data: T[];
    columns: ColumnDef<T>[];
    onRowClick?: (row: T) => void;
}

export const TableBody = <T,>({ data, columns, onRowClick }: TableBodyProps<T>) => {
    return (
        <tbody>
            {data.map((row, index) => (
                <tr
                    key={index}
                    onClick={() => onRowClick?.(row)}
                    style={{ cursor: onRowClick ? "pointer" : "default" }}
                >
                    {columns.map((column) => (
                        <td key={String(column.key)}>
                            {column.render
                                ? column.render(row[column.key], row)
                                : String(row[column.key] ?? "")}
                        </td>
                    ))}
                </tr>
            ))}
        </tbody>
    );
};
