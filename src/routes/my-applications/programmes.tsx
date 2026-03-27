import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { MoveLeft } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { createColumnHelper, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import type { SortingState } from '@tanstack/react-table';

import { fetchProgrammes } from '../../data/portal-api';
import { useQuery } from '@tanstack/react-query';
import type { Application } from '../../data/portal-data';
import { DataTable } from '@/components/DataTable';

export const Route = createFileRoute('/my-applications/programmes')({
  component: Programmes,
});

const columnHelper = createColumnHelper<Application>();

const columns = [
  columnHelper.accessor('id', {
    header: 'Application ID',
    cell: (info) => <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline">
      {info.getValue()}
    </Link>,
  }),
  columnHelper.accessor('programme', {
    header: 'Programme / Course',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('startDate', {
    header: 'Start Date',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('createdOn', {
    header: 'Created On',
    cell: (info) => info.getValue(),
  }),
  columnHelper.display({
    id: 'actions',
    cell: (info) => (
      <div className="flex flex-col gap-1 items-end justify-end">
        {info.row.original.links.map((link, lIdx) => (
          <Link key={lIdx} to={link.to} className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap">
            {link.label}
          </Link>
        ))}
      </div>
    ),
  }),
];

function Programmes() {
  const { data: programmes = [], isLoading } = useQuery({
    queryKey: ['programmes'],
    queryFn: fetchProgrammes,
  });

  const [sorting, setSorting] = useState<SortingState>([{ id: 'createdOn', desc: true }]);

  const table = useReactTable({
    data: programmes,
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
            { label: 'Home', to: '/' },
            { label: 'My applications', to: '/my-applications' },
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
              My <span className="text-myuni-red">applications</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Track your progress. Here you can see the status of all your current and past applications to MyUni. We'll update this dashboard as your
              applications move through our review process.
            </p>
          </div>
          <div>
            <button className="bg-myuni-red text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#801226] transition-colors whitespace-nowrap shadow-sm">
              New application
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#E5E5E5] rounded shadow-sm">
          <DataTable table={table} isLoading={isLoading} emptyMessage="No applications found." />
        </div>
      </div>
    </main>
  );
}
