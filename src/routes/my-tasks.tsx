import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from "react";
import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    MoveLeft,
    Search
} from "lucide-react";
import { Breadcrumbs } from "../components/Breadcrumbs";
import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
    getFilteredRowModel,
} from "@tanstack/react-table";
import type { SortingState } from "@tanstack/react-table";

export const Route = createFileRoute('/my-tasks')({
    component: MyTasks,
})

type Task = {
    id: string;
    programme: string;
    subject: string;
    dueDate: string;
    status: string;
};

const DATA: Task[] = [
    {
        id: "1",
        programme: "BSc Intercalated Degree",
        subject: "Address Declaration",
        dueDate: "20/11/2025",
        status: "Cancelled",
    },
    {
        id: "2",
        programme: "BSc Mathematics",
        subject: "Provide offer evidence",
        dueDate: "11/12/2025",
        status: "Completed",
    },
    {
        id: "3",
        programme: "BSc Intercalated Degree",
        subject: "Review Your Student Visa Data",
        dueDate: "12/12/2025",
        status: "Cancelled",
    },
    {
        id: "4",
        programme: "BSc Mathematics",
        subject: "Provide offer evidence",
        dueDate: "16/12/2025",
        status: "Cancelled",
    }
];

const columnHelper = createColumnHelper<Task>();

const columns = [
    columnHelper.accessor("programme", {
        header: "Programme",
        cell: info => (
            <Link to="." className="text-slate-900 font-bold underline hover:no-underline">
                {info.getValue()}
            </Link>
        ),
    }),
    columnHelper.accessor("subject", {
        header: "Subject",
        cell: info => info.getValue(),
    }),
    columnHelper.accessor("dueDate", {
        header: "Due Date",
        cell: info => info.getValue(),
    }),
    columnHelper.accessor("status", {
        header: "Status",
        cell: info => info.getValue(),
    }),
    columnHelper.display({
        id: "actions",
        cell: () => (
            <div className="flex justify-end">
                <Link
                    to="."
                    className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap"
                >
                    View task
                </Link>
            </div>
        ),
    }),
];

function MyTasks() {
    const [sorting, setSorting] = useState<SortingState>([
        { id: 'dueDate', desc: false }
    ]);
    const [globalFilter, setGlobalFilter] = useState("");

    const table = useReactTable({
        data: DATA,
        columns,
        state: {
            sorting,
            globalFilter,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    });

    return (
        <main className="min-h-screen bg-slate-50/50 pt-10 pb-20">
            <div className="max-w-7xl mx-auto px-4">
                {/* Breadcrumbs */}
                <Breadcrumbs
                    items={[
                        { label: "Home", to: "/" },
                        { label: "My tasks", to: "/my-tasks" }
                    ]}
                    className="mb-8"
                />

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-4">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-slate-500 hover:text-myuni-red transition-colors group"
                        >
                            <MoveLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            <span>Back to Home</span>
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                            My <span className="text-myuni-red">tasks</span>
                        </h1>
                        <p className="text-lg text-slate-600 max-w-4xl">
                            Please see below all tasks with regards to your application(s). Tasks relating to unsuccessful, declined, withdrawn or cancelled applications will not be visible.
                        </p>
                    </div>
                </div>

                {/* Search and Table Container */}
                <div className="bg-white border border-[#E5E5E5] rounded shadow-sm overflow-hidden">
                    {/* Search Bar */}
                    <div className="p-6 border-b border-[#E5E5E5] flex justify-end">
                        <div className="relative flex items-center max-w-sm w-full">
                            <input
                                type="text"
                                placeholder="Search"
                                value={globalFilter ?? ""}
                                onChange={e => setGlobalFilter(e.target.value)}
                                className="w-full pl-4 pr-12 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-myuni-red/20 focus:border-myuni-red"
                            />
                            <button className="absolute right-0 top-0 bottom-0 px-4 border-l border-slate-200 flex items-center justify-center text-myuni-red hover:bg-slate-50 transition-colors">
                                <Search className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                {table.getHeaderGroups().map(headerGroup => (
                                    <tr key={headerGroup.id} className="border-b border-[#E5E5E5] text-[15px] font-bold text-slate-900">
                                        {headerGroup.headers.map(header => (
                                            <th
                                                key={header.id}
                                                className={`px-6 py-4 font-bold ${header.column.getCanSort() ? 'cursor-pointer select-none group' : ''}`}
                                                onClick={header.column.getToggleSortingHandler()}
                                            >
                                                <div className="flex items-center gap-1">
                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}
                                                    {header.column.getCanSort() && (
                                                        <span className="text-slate-400">
                                                            {{
                                                                asc: <ArrowUp className="w-4 h-4" />,
                                                                desc: <ArrowDown className="w-4 h-4" />,
                                                            }[header.column.getIsSorted() as string] ?? (
                                                                    header.id !== 'actions' && <ArrowUpDown className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                                )}
                                                        </span>
                                                    )}
                                                </div>
                                            </th>
                                        ))}
                                    </tr>
                                ))}
                            </thead>
                            <tbody className="divide-y divide-[#F0F0F0]">
                                {table.getRowModel().rows.map(row => (
                                    <tr key={row.id} className="text-[15px] text-slate-900 hover:bg-slate-50/50 transition-colors">
                                        {row.getVisibleCells().map(cell => (
                                            <td key={cell.id} className="px-6 py-5">
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    )
}
