import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { MoveLeft, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { createColumnHelper, getCoreRowModel, getSortedRowModel, useReactTable, getFilteredRowModel } from '@tanstack/react-table';
import type { SortingState } from '@tanstack/react-table';

import { fetchTasks } from '../data/portal-api';
import { useQuery } from '@tanstack/react-query';
import type { Task } from '../data/portal-data';
import { DataTable } from '../components/DataTable';

export const Route = createFileRoute('/my-tasks')({
  component: MyTasks,
});

const columnHelper = createColumnHelper<Task>();

const columns = [
  columnHelper.accessor('programme', {
    header: 'Programme',
    cell: (info) => (
      <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline">
        {info.getValue()}
      </Link>
    ),
  }),
  columnHelper.accessor('subject', {
    header: 'Subject',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('dueDate', {
    header: 'Due Date',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => info.getValue(),
  }),
  columnHelper.display({
    id: 'actions',
    cell: () => (
      <div className="flex justify-end">
        <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap">
          View task
        </Link>
      </div>
    ),
  }),
];

function MyTasks() {
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
  });

  const [sorting, setSorting] = useState<SortingState>([{ id: 'dueDate', desc: false }]);
  const [globalFilter, setGlobalFilter] = useState('');

  const table = useReactTable({
    data: tasks,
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
            { label: 'Home', to: '/' },
            { label: 'My tasks', to: '/my-tasks' },
          ]}
          className="mb-8"
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-myuni-red transition-colors group">
              <MoveLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              My <span className="text-myuni-red">tasks</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-4xl">
              Please see below all tasks with regards to your application(s). Tasks relating to unsuccessful, declined, withdrawn or cancelled applications will
              not be visible.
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
                value={globalFilter ?? ''}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border border-slate-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-myuni-red/20 focus:border-myuni-red"
              />
              <button className="absolute right-0 top-0 bottom-0 px-4 border-l border-slate-200 flex items-center justify-center text-myuni-red hover:bg-slate-50 transition-colors">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          <DataTable table={table} isLoading={isLoading} emptyMessage="No tasks found." />
        </div>
      </div>
    </main>
  );
}
