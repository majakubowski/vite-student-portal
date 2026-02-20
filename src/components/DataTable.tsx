import { flexRender, type Table } from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Spinner } from './Spinner';

interface DataTableProps<TData> {
  table: Table<TData>;
  isLoading?: boolean;
  emptyMessage?: string;
}

export function DataTable<TData>({ table, isLoading, emptyMessage = 'No data found.' }: DataTableProps<TData>) {
  return (
    <div className="overflow-x-auto min-h-[400px] flex flex-col">
      {isLoading ? (
        <Spinner className="flex-1" />
      ) : table.getRowModel().rows.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-slate-500 italic py-12">{emptyMessage}</div>
      ) : (
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="border-b border-[#E5E5E5] text-[15px] font-bold text-slate-900">
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className={`px-6 py-4 font-bold ${header.column.getCanSort() ? 'cursor-pointer select-none group' : ''}`}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <span className="text-slate-400">
                          {{
                            asc: <ArrowUp className="w-4 h-4" />,
                            desc: <ArrowDown className="w-4 h-4" />,
                          }[header.column.getIsSorted() as string] ??
                            (header.id !== 'actions' && <ArrowUpDown className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />)}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-[#F0F0F0]">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="text-[15px] text-slate-900 hover:bg-slate-50/50 transition-colors">
                {row.getVisibleCells().map((cell) => (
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
  );
}
