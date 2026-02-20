import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { MoveLeft } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { createColumnHelper, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import type { SortingState } from '@tanstack/react-table';

import { fetchAppointments } from '../../data/portal-api';
import { useQuery } from '@tanstack/react-query';
import type { Appointment } from '../../data/portal-data';
import { DataTable } from '../../components/DataTable';

export const Route = createFileRoute('/my-appointments/')({
  component: MyAppointments,
});

const columnHelper = createColumnHelper<Appointment>();

const columns = [
  columnHelper.accessor('appointmentId', {
    header: 'Appointment ID',
    cell: (info) => (
      <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline">
        {info.getValue()}
      </Link>
    ),
  }),
  columnHelper.accessor('type', {
    header: 'Appointment Type',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('startDate', {
    header: 'Start Date and Time',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('endDate', {
    header: 'End Date and Time',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('status', {
    header: 'Appointment Status',
    cell: (info) => info.getValue(),
  }),
  columnHelper.display({
    id: 'actions',
    cell: () => (
      <div className="flex justify-end">
        <Link to="." className="text-[#005a9c] font-bold underline hover:no-underline whitespace-nowrap">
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
  });

  const [sorting, setSorting] = useState<SortingState>([{ id: 'appointmentId', desc: true }]);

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
            { label: 'Home', to: '/' },
            { label: 'My appointments', to: '/my-appointments' },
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
              My <span className="text-myuni-red">appointments</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-4xl">
              This page shows your past and upcoming appointments. You may choose to check the appointment details or make changes to their date or time. Dates
              are displayed in local time based on your regional settings.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Table Container */}
          <div className="bg-white border border-[#E5E5E5] rounded shadow-sm overflow-hidden">
            <DataTable table={table} isLoading={isLoading} emptyMessage="No appointments found." />
          </div>
        </div>
      </div>
    </main>
  );
}
