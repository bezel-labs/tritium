'use client';

import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from '@bezel-labs/tritium';

/** A cell's text, set in code type when it's a name or value from the source. */
export type DocTableCell = string | { code: string };
export type DocTableRow = { id: string; cells: DocTableCell[] };

/**
 * A reference table in the reading column, for rows of plain data that a server page builds.
 * The React Aria collection renders on the client, so the page passes data rather than elements.
 */
export function DocTable({ label, columns, rows }: { label: string; columns: string[]; rows: DocTableRow[] }) {
  return (
    <Table aria-label={label} variant="striped" size="sm" className="doc-table">
      <TableHeader>
        {columns.map((column, index) => (
          <TableColumn key={column} id={column} isRowHeader={index === 0}>
            {column}
          </TableColumn>
        ))}
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id} id={row.id}>
            {row.cells.map((cell, index) => (
              <TableCell key={index}>{typeof cell === 'string' ? cell : <code>{cell.code}</code>}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
