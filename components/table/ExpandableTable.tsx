"use client";

import React, { useState, useMemo, useEffect } from "react";
import { ExpandableTableProps, Column } from "./types";

const ExpandableTable = <T extends Record<string, unknown>>({
  data,
  columns,
  expandable = false,
  expandableContent,
  expandableColumnTitle = "More",
  tabs,
  activeTab,
  onTabChange,
  className = "",
  tableClassName = "",
  headerClassName = "",
  rowClassName = "",
  cellClassName = "",
  expandableRowClassName = "",
  expandableCellClassName = "",
  loading = false,
  emptyMessage = "داده ای موجود نیست",
  stickyHeader = false,
  maxHeight,
  onRowClick,
  rowKey,
  responsiveBreakpoint = "md",
  expandIcon = "+",
  collapseIcon = "-",
  dir = "rtl",
}: ExpandableTableProps<T>) => {
  const [expandedRows, setExpandedRows] = useState<Set<string | number>>(
    new Set()
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const breakpoints = {
        sm: 640,
        md: 768,
        lg: 1024,
      };
      setIsMobile(window.innerWidth < breakpoints[responsiveBreakpoint]);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [responsiveBreakpoint]);

  const getRowKey = (row: T, index: number): string | number => {
    if (rowKey) {
      if (typeof rowKey === "function") {
        return rowKey(row, index);
      }
      return String(row[rowKey]);
    }
    return index;
  };

  const toggleRowExpansion = (key: string | number) => {
    const newExpandedRows = new Set(expandedRows);
    if (newExpandedRows.has(key)) {
      newExpandedRows.delete(key);
    } else {
      newExpandedRows.add(key);
    }
    setExpandedRows(newExpandedRows);
  };

  const visibleColumns = useMemo(() => {
    if (!expandable || !isMobile) {
      return columns.filter((col) => !col.hidden);
    }

    return columns.filter((col) => !col.hidden && !col.responsive);
  }, [columns, expandable, isMobile]);

  const responsiveColumns = useMemo(() => {
    return columns.filter((col) => col.responsive && !col.hidden);
  }, [columns]);

  const renderCell = (column: Column<T>, row: T, index: number) => {
    const value = row[column.key as keyof T];

    if (column.renderCell) {
      return column.renderCell(value, row, index);
    }

    return <span>{String(value)}</span>;
  };

  const renderExpandableContent = (row: T, index: number) => {
    if (expandableContent) {
      return expandableContent(row, index);
    }

    if (responsiveColumns.length > 0) {
      return (
        <div className="p-4 bg-gray-50 dark:bg-gray-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {responsiveColumns.map((col) => (
              <div key={String(col.key)} className="flex flex-col">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {col.title}
                </span>
                <span className="text-sm">{renderCell(col, row, index)}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 bg-gray-50 dark:bg-gray-800">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {emptyMessage}
        </p>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={`flex items-center justify-center p-8 ${className}`}>
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2">در حال بارگذاری...</span>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div
        className={`flex items-center justify-center p-8 text-gray-500 ${className}`}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`} dir={dir}>
      {/* Tabs */}
      {tabs && tabs.length > 0 && (
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={`
                flex items-center px-4 py-2 text-sm font-medium border-b-2 transition-colors
                ${
                  activeTab === tab.id
                    ? "border-green-600 text-green-600 bg-green-50 dark:bg-green-900/20"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }
              `}
            >
              {tab.icon && (
                <span className={dir === "rtl" ? "ml-2" : "mr-2"}>
                  {tab.icon}
                </span>
              )}
              {tab.title}
              {tab.count !== undefined && (
                <span
                  className={`${
                    dir === "rtl" ? "mr-2" : "ml-2"
                  } px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 rounded-full`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <div
        className={`overflow-auto ${maxHeight ? `max-h-[${maxHeight}]` : ""}`}
      >
        <table className={`w-full border-collapse ${tableClassName}`}>
          <thead className={stickyHeader ? "sticky top-0 z-10" : ""}>
            <tr className={headerClassName}>
              {visibleColumns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`
                     px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 
                     uppercase tracking-wider bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700
                     ${column.width ? `w-[${column.width}]` : ""}
                     ${dir === "rtl" ? "text-right" : "text-left"}
                   `}
                  style={{ width: column.width }}
                >
                  {column.title}
                </th>
              ))}
              {expandable && isMobile && (
                <th
                  className={`px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 w-16 text-center"
                  }`}
                >
                  {expandableColumnTitle}
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {data.map((row, index) => {
              const key = getRowKey(row, index);
              const isExpanded = expandedRows.has(key);

              return (
                <React.Fragment key={key}>
                  <tr
                    className={`
                      hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                      ${onRowClick ? "cursor-pointer" : ""}
                      ${rowClassName}
                    `}
                    onClick={() => onRowClick?.(row, index)}
                  >
                    {visibleColumns.map((column) => (
                      <td
                        key={String(column.key)}
                        className={`
                           px-4 py-3 text-sm text-gray-900 dark:text-gray-100
                           ${dir === "rtl" ? "text-right" : "text-left"}
                           ${cellClassName}
                         `}
                      >
                        {renderCell(column, row, index)}
                      </td>
                    ))}
                    {expandable && isMobile && (
                      <td className={`px-4 py-3 text-center ${cellClassName}`}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleRowExpansion(key);
                          }}
                          className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                        >
                          {isExpanded ? collapseIcon : expandIcon}
                        </button>
                      </td>
                    )}
                  </tr>
                  {expandable && isMobile && isExpanded && (
                    <tr className={expandableRowClassName}>
                      <td
                        colSpan={
                          visibleColumns.length +
                          (expandable && isMobile ? 1 : 0)
                        }
                        className={expandableCellClassName}
                      >
                        {renderExpandableContent(row, index)}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpandableTable;
