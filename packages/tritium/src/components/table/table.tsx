'use client';

import type { ComponentProps, CSSProperties } from 'react';
import {
  Cell as AriaCell,
  Collection,
  Column as AriaColumn,
  ColumnResizer,
  composeRenderProps,
  ResizableTableContainer,
  Row as AriaRow,
  Table as AriaTable,
  TableBody as AriaTableBody,
  TableHeader as AriaTableHeader,
  useTableOptions,
  type CellProps,
  type ColumnProps,
  type ResizableTableContainerProps,
  type RowProps,
  type TableBodyProps,
  type TableHeaderProps,
} from 'react-aria-components';
import { cx } from '../_shared/cx';
import { Checkbox } from '../checkbox/checkbox';
import styles from './table.module.css';

export type TableVariant = 'default' | 'striped';
export type TableSize = 'sm' | 'default' | 'lg';

type ClassName<T> = string | ((values: T & { defaultClassName: string | undefined }) => string);

// Prefixes the component's base class onto a string or function className.
const withBase = <T,>(base: string, className: ClassName<T> | undefined) =>
  composeRenderProps(className, (className) => cx(base, className));

const SIZE_CLASS = { sm: 'sizeSm', lg: 'sizeLg' } as const;

export type TableProps = ComponentProps<typeof AriaTable> & {
  /** `striped` shades every other row. */
  variant?: TableVariant;
  /** Row density. */
  size?: TableSize;
  /** Pins the header while the body scrolls. Give the table a height with `containerStyle`. */
  isStickyHeader?: boolean;
  /** Lets columns be resized. Add `allowsResizing` to each `TableColumn` that should have a handle. */
  isResizable?: boolean;
  /** Class for the scrolling element that wraps the table. */
  containerClassName?: string;
  /** Style for the scrolling element that wraps the table, e.g. a `maxHeight`. */
  containerStyle?: CSSProperties;
  /** Called when a user starts resizing a column. Receives the current column widths. */
  onColumnResizeStart?: ResizableTableContainerProps['onResizeStart'];
  /** Called continuously while a column is resized. Use it with `TableColumn` `width` to control widths. */
  onColumnResize?: ResizableTableContainerProps['onResize'];
  /** Called after a column resize ends. Use it to persist widths. */
  onColumnResizeEnd?: ResizableTableContainerProps['onResizeEnd'];
};

export function Table({
  className,
  variant = 'default',
  size = 'default',
  isStickyHeader,
  isResizable,
  containerClassName,
  containerStyle,
  onColumnResizeStart,
  onColumnResize,
  onColumnResizeEnd,
  ...props
}: TableProps) {
  const base = cx(
    styles.root,
    variant === 'striped' && styles.striped,
    size !== 'default' && styles[SIZE_CLASS[size]],
    isStickyHeader && styles.stickyHeader,
    isResizable && styles.resizable,
  );
  const containerBase = cx(styles.container, containerClassName);
  const table = (
    <AriaTable
      data-slot="table"
      data-variant={variant}
      data-size={size}
      {...props}
      className={withBase(base, className)}
    />
  );

  return isResizable ? (
    <ResizableTableContainer
      data-slot="table-container"
      className={containerBase}
      style={containerStyle}
      onResizeStart={onColumnResizeStart}
      onResize={onColumnResize}
      onResizeEnd={onColumnResizeEnd}
    >
      {table}
    </ResizableTableContainer>
  ) : (
    <div data-slot="table-container" className={containerBase} style={containerStyle}>
      {table}
    </div>
  );
}

/**
 * The header row. With `selectionMode="multiple"` it adds a select-all checkbox column, and with
 * `selectionMode` set it adds the leading selection column automatically.
 */
export function TableHeader<T extends object>({ className, columns, children, ...props }: TableHeaderProps<T>) {
  const { selectionBehavior, selectionMode } = useTableOptions();
  return (
    <AriaTableHeader data-slot="table-header" {...props} className={className}>
      {selectionBehavior === 'toggle' && (
        <AriaColumn
          data-slot="table-column"
          className={cx(styles.column, styles.columnSelect)}
          width={44}
          minWidth={44}
          maxWidth={44}
        >
          {selectionMode === 'multiple' && <Checkbox slot="selection" />}
        </AriaColumn>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaTableHeader>
  );
}

export type TableColumnProps = ColumnProps & {
  /** Adds a drag handle on the column's trailing edge. The table needs `isResizable`. */
  allowsResizing?: boolean;
};

const sortIcon = (
  <svg
    className={styles.sort}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <path className={styles.sortUp} d="M4 6.5l4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
    <path className={styles.sortDown} d="M4 9.5l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** A column header. Add `allowsSorting` to make it sortable and `allowsResizing` to make it resizable. */
export function TableColumn({ className, children, allowsResizing, ...props }: TableColumnProps) {
  return (
    <AriaColumn data-slot="table-column" {...props} className={withBase(styles.column, className)}>
      {composeRenderProps(children, (children, { allowsSorting, sortDirection }) => (
        <>
          <div data-slot="table-column-content" className={styles.columnContent}>
            <span data-slot="table-column-label" className={styles.columnLabel}>{children}</span>
            {allowsSorting && (
              <span data-slot="table-sort-icon" className={styles.sortIcon} data-direction={sortDirection}>
                {sortIcon}
              </span>
            )}
          </div>
          {allowsResizing && <ColumnResizer data-slot="table-resizer" className={styles.resizer} />}
        </>
      ))}
    </AriaColumn>
  );
}

/** The body. Use `renderEmptyState` to show an `Empty` when there are no rows. */
export function TableBody<T extends object>({ className, ...props }: TableBodyProps<T>) {
  return <AriaTableBody data-slot="table-body" {...props} className={withBase(styles.body, className)} />;
}

/** A row. With `selectionMode` set it adds the leading selection checkbox cell automatically. */
export function TableRow<T extends object>({ className, columns, children, ...props }: RowProps<T>) {
  const { selectionBehavior } = useTableOptions();
  return (
    <AriaRow data-slot="table-row" {...props} className={withBase(styles.row, className)}>
      {selectionBehavior === 'toggle' && (
        <AriaCell data-slot="table-cell" className={cx(styles.cell, styles.cellSelect)}>
          <Checkbox slot="selection" />
        </AriaCell>
      )}
      <Collection items={columns}>{children}</Collection>
    </AriaRow>
  );
}

export function TableCell({ className, ...props }: CellProps) {
  return <AriaCell data-slot="table-cell" {...props} className={withBase(styles.cell, className)} />;
}
