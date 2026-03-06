import type { Meta, StoryObj } from "@storybook/react-vite";
import { shuffleArray } from "../../utils/shuffleArray";
import Table from ".";
import type { TableProps } from ".";
import Badge from "../badge";

import type { ComponentType } from "react";

interface TableData {
    id: number;
    name: string;
}

const meta: Meta<TableProps<TableData>> = {
    title: "Data/Table",
    component: Table as unknown as ComponentType<TableProps<TableData>>,
    parameters: {
        layout: "centered",
    },
};

export default meta;
type Story = StoryObj<TableProps<TableData>>;

export const Default: Story = {
    args: {
        columns: [
            { key: "id", title: "ID" },
            { key: "name", title: "Name" },
        ],
        data: [
            { id: 1, name: "Example1" },
            { id: 5, name: "Example5" },
            { id: 3, name: "Example3" },
            { id: 2, name: "Example2" },
            { id: 4, name: "Example4" },
        ],
    },
};

export const Sortable: Story = {
    args: {
        ...Default.args,
        columns: [
            { key: "id", title: "ID", sortable: true },
            { key: "name", title: "Name" },
        ],
    },
};

export const AllSortable: Story = {
    args: {
        ...Default.args,
        sortable: true, // 全カラムソート可能
    },
};

export const WithRender: Story = {
    args: {
        columns: [
            { key: "id", title: "ID", sortable: true },
            { key: "name", title: "Name", sortable: true },
            {
                key: "id",
                title: "Status",
                render: (_, row) => (
                    <Badge
                        color={row.id % 2 === 0 ? "success" : "warning"}
                        label={row.id % 2 === 0 ? "Active" : "Pending"}
                    />
                ),
            },
        ],
        data: Default.args!.data,
    },
};

export const Empty: Story = {
    args: {
        ...Default.args,
        data: [],
        emptyMessage: "No users found",
    },
};

export const Loading: Story = {
    args: {
        ...Default.args,
        loading: true,
    },
};

export const WithRowClick: Story = {
    args: {
        ...Default.args,
        sortable: true,
        onRowClick: (row) => alert(`Clicked: ${row.name}`),
    },
};

interface TableData2 {
    id: number;
    name: string;
    email: string;
    status: string;
}

type Story2 = StoryObj<TableProps<TableData2>>;

export const LargeDataset: Story2 = {
    args: {
        columns: [
            { key: "id", title: "ID", sortable: true, width: "80px" },
            { key: "name", title: "Name", sortable: true },
            { key: "email", title: "Email", sortable: true },
            {
                key: "status",
                title: "Status",
                render: (value, row) => (
                    <Badge
                        color={
                            row.id % 3 === 0 ? "success" : row.id % 3 === 1 ? "warning" : "default"
                        }
                        label={String(value)}
                    />
                ),
            },
        ],
        data: shuffleArray<TableData2>(
            Array.from({ length: 20 }, (_, i) => ({
                id: i + 1,
                name: `User ${i + Math.round(Math.random() * 10)}`,
                email: `user${i + Math.round(Math.random() * 1000)}@example.com`,
                status: i % 3 === 0 ? "Active" : i % 3 === 1 ? "Pending" : "Inactive",
            }))
        ),
        sortable: true,
    },
};

export const FilterAble: Story2 = {
    args: {
        ...LargeDataset.args,
        filterable: true,
    },
};
