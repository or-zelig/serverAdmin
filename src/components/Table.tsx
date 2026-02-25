import { ReactNode } from 'react';

interface Column {
  header: string;
  accessor: string;
  render?: (value: any, row: any) => ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  renderExpandedRow?: (row: any) => ReactNode;
  expandedRows?: Set<string | number>;
  onRowToggle?: (id: string | number) => void;
  getRowId?: (row: any) => string | number;
}

export function Table({
  columns,
  data,
  renderExpandedRow,
  expandedRows,
  onRowToggle,
  getRowId = (row) => row.id,
}: TableProps) {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.accessor}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const rowId = getRowId(row);
            const isExpanded = expandedRows?.has(rowId);

            return (
              <>
                <tr key={rowId}>
                  {columns.map((column) => (
                    <td key={column.accessor}>
                      {column.render
                        ? column.render(row[column.accessor], row)
                        : row[column.accessor]}
                    </td>
                  ))}
                </tr>
                {isExpanded && renderExpandedRow && (
                  <tr>
                    <td colSpan={columns.length}>
                      {renderExpandedRow(row)}
                    </td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
