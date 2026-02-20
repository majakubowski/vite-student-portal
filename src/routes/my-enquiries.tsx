import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  MoveLeft,
  Search,
  Plus,
  ListFilter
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
import FaqInlineSearch from "../components/FaqInlineSearch";

import { fetchEnquiries } from '../data/portal-api'
import { useQuery } from '@tanstack/react-query'
import type { Enquiry } from '../data/portal-data'
import { Spinner } from '../components/Spinner'

export const Route = createFileRoute('/my-enquiries')({
  component: MyEnquiries,
})

const columnHelper = createColumnHelper<Enquiry>();

const columns = [
  columnHelper.accessor("caseNumber", {
    header: "Case Number",
    cell: info => (
      <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline">
        {info.getValue()}
      </Link>
    ),
  }),
  columnHelper.accessor("topic", {
    header: "Topic",
    cell: info => info.getValue(),
  }),
  columnHelper.accessor("enquiryType", {
    header: "Enquiry Type",
    cell: info => info.getValue() || "-",
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: info => info.getValue(),
  }),
  columnHelper.accessor("dateCreated", {
    header: "Date Created",
    cell: info => info.getValue(),
  }),
  columnHelper.display({
    id: "actions",
    cell: () => (
      <div className="flex flex-col items-end gap-1">
        <Link
          to="."
          className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap text-sm"
        >
          Details
        </Link>
        <Link
          to="."
          className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap text-sm"
        >
          Cancel
        </Link>
      </div>
    ),
  }),
];

function MyEnquiries() {
  const { data: enquiries = [], isLoading } = useQuery({
    queryKey: ['enquiries'],
    queryFn: fetchEnquiries,
  })

  const [sorting, setSorting] = useState<SortingState>([
    { id: 'dateCreated', desc: true }
  ]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("All enquiries");

  const table = useReactTable({
    data: enquiries,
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
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "My enquiries", to: "/my-enquiries" }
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
              My <span className="text-myuni-red">enquiries</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-4xl">
              Have questions? We&apos;re here to help. View your previous communications with our support team or start a new enquiry about your application, student life, or any other topic.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* FAQ Inline Search */}
          <FaqInlineSearch />

          {/* Table Container */}
          <div className="bg-white border border-[#E5E5E5] rounded shadow-sm overflow-hidden">
            {/* Table Controls */}
            <div className="p-6 border-b border-[#E5E5E5] flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative group inline-block">
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#F8F9FA] border border-[#E5E5E5] rounded text-sm font-bold text-slate-900 group-hover:bg-slate-100 transition-colors">
                    <ListFilter className="w-4 h-4" />
                    <span>{statusFilter}</span>
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <div className="absolute left-0 top-full mt-1 w-48 bg-white border border-[#E5E5E5] rounded shadow-lg z-20 hidden group-hover:block">
                    <div className="py-2">
                      {["All enquiries", "Opened enquiries", "Closed enquiries"].map((status) => (
                        <button
                          key={status}
                          onClick={() => setStatusFilter(status)}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-myuni-red hover:text-white transition-colors ${status === statusFilter ? 'bg-blue-600 text-white' : 'text-slate-700'}`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <Link
                  to="."
                  className="bg-myuni-red text-white px-6 py-2 rounded font-bold text-sm hover:bg-myuni-red/90 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  New enquiry
                </Link>

                <div className="relative flex items-center max-w-sm flex-grow">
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
            </div>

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
