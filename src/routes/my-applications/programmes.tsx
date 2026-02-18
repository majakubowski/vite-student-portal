import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from "react";
import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    MoveLeft
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import type { SortingState } from "@tanstack/react-table";

export const Route = createFileRoute('/my-applications/programmes')({
    component: Programmes,
})

type Application = {
    id: string;
    programme: string;
    startDate: string;
    status: string;
    createdOn: string;
    links: { label: string; to: string }[];
};

const DATA: Application[] = [
    {
        id: "PA-2025-154383",
        programme: "BSc Mathematics",
        startDate: "2026/27 academic year",
        status: "Draft",
        createdOn: "16/11/2025",
        links: [
            { label: "Continue application", to: "." },
            { label: "Delete application", to: "." }
        ]
    },
    {
        id: "PA-2025-154382",
        programme: "BSc Mathematics",
        startDate: "2026/27 academic year",
        status: "Conditional offer accepted",
        createdOn: "16/11/2025",
        links: [
            { label: "Application details", to: "." }
        ]
    },
    {
        id: "PA-2025-154355",
        programme: "BSc Intercalated Degree",
        startDate: "2025/26 academic year",
        status: "Conditional offer accepted",
        createdOn: "05/11/2025",
        links: [
            { label: "Application details", to: "." }
        ]
    }
];

const columnHelper = createColumnHelper<Application>();

const columns = [
    columnHelper.accessor("id", {
        header: "Application ID",
        cell: info => info.getValue(),
    }),
    columnHelper.accessor("programme", {
        header: "Programme / Course",
        cell: info => info.getValue(),
    }),
    columnHelper.accessor("startDate", {
        header: "Start Date",
        cell: info => info.getValue(),
    }),
    columnHelper.accessor("status", {
        header: "Status",
        cell: info => info.getValue(),
    }),
    columnHelper.accessor("createdOn", {
        header: "Created On",
        cell: info => info.getValue(),
    }),
    columnHelper.display({
        id: "actions",
        cell: info => (
            <div className="flex flex-col gap-1 items-end justify-end">
                {info.row.original.links.map((link, lIdx) => (
                    <Link
                        key={lIdx}
                        to={link.to}
                        className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap"
                    >
                        {link.label}
                    </Link>
                ))}
            </div>
        ),
    }),
];

function Programmes() {
    const [sorting, setSorting] = useState<SortingState>([
        { id: 'createdOn', desc: true }
    ]);

    const table = useReactTable({
        data: DATA,
        columns,
        state: {
            sorting,
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        <main className="min-h-screen bg-slate-50/50 pt-10 pb-20">
            <div className="max-w-7xl mx-auto px-4">
                {/* Breadcrumbs */}
                <Breadcrumbs
                    items={[
                        { label: "Home", to: "/" },
                        { label: "My applications", to: "/my-applications" }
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
                            My <span className="text-myuni-red">applications</span>
                        </h1>
                        <p className="text-lg text-slate-600 max-w-2xl">
                            Track your progress. Here you can see the status of all your current and past applications to MyUni. We'll update this dashboard as your applications move through our review process.
                        </p>
                    </div>
                    <div>
                        <button className="bg-myuni-red text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#801226] transition-colors whitespace-nowrap shadow-sm">
                            New application
                        </button>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-white border border-[#E5E5E5] rounded shadow-sm overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            {table.getHeaderGroups().map(headerGroup => (
                                <tr key={headerGroup.id} className="border-b border-[#E5E5E5] text-[15px] font-bold text-slate-900">
                                    {headerGroup.headers.map(header => (
                                        <th
                                            key={header.id}
                                            className={`px-6 py-4 font-bold ${header.column.getCanSort() ? 'cursor-pointer select-none' : ''}`}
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
        </main>
    );
}
