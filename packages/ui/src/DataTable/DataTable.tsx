import type { ReactNode } from 'react';

import styles from './DataTable.module.css';

/** Definition of one table column. */
export interface Column<Row> {
  key: string;
  header: string;
  render: (row: Row) => ReactNode;
}

/** Props for {@link DataTable}. */
export interface DataTableProps<Row> {
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  caption: string;
}

/**
 * Accessible, horizontally scrollable table.
 * @param props Columns, rows, a key extractor and a caption for screen readers.
 * @returns The table.
 */
export function DataTable<Row>({ columns, rows, rowKey, caption }: DataTableProps<Row>) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <caption className={styles.caption}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key}>{column.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
