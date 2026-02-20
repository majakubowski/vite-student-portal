import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  MoveLeft,
} from "lucide-react";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { SortingState } from "@tanstack/react-table";

import { fetchAppointments } from '../../data/portal-api'
import { useQuery } from '@tanstack/react-query'
import type { Appointment } from '../../data/portal-data'
import { Spinner } from '../../components/Spinner'

export const Route = createFileRoute('/my-appointments/')({
  component: MyAppointments,
})

const columnHelper = createColumnHelper<Appointment>();

const columns = [
  columnHelper.accessor("appointmentId", {
    header: "Appointment ID",
    cell: info => (
      <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline">
        {info.getValue()}
      </Link>
    ),
  }),
  columnHelper.accessor("type", {
    header: "Appointment Type",
    cell: info => info.getValue(),
  }),
  columnHelper.accessor("startDate", {
    header: "Start Date and Time",
    cell: info => info.getValue(),
  }),
  columnHelper.accessor("endDate", {
    header: "End Date and Time",
    cell: info => info.getValue(),
  }),
  columnHelper.accessor("status", {
    header: "Appointment Status",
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
          View details
        </Link>
      </div>
    ),
  }),
];

function MyAppointments() {
  const { data: appointments = [], isLoading } = useQuery({
    queryKey: ['appointments'],
    queryFn: fetchAppointments,
  })

  const [sorting, setSorting] = useState<SortingState>([
    { id: 'appointmentId', desc: true }
  ]);

  const table = useReactTable({
    data: appointments,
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
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "My appointments", to: "/my-appointments" }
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
              My <span className="text-myuni-red">appointments</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-4xl">
              This page shows your past and upcoming appointments. You may choose to check the appointment details or make changes to their date or time. Dates are displayed in local time based on your regional settings.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Table Container */}
          <div className="bg-white border border-[#E5E5E5] rounded shadow-sm overflow-hidden">
            <div className="overflow-x-auto min-h-[400px] flex flex-col">
              {isLoading ? (
                <Spinner className="flex-1" />
              ) : (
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
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
