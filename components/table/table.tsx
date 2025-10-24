"use client";

import React, { useState } from "react";
import rebarData from "@/api/rebar.json";
import ExpandableTable from "./ExpandableTable";
import { Column, RebarRow, TabItem } from "./types";

export const Table = () => {
  const { data } = rebarData;
  const { tables } = data;
  const [activeTab, setActiveTab] = useState(0);
  const currentTable = tables[activeTab] || tables[0];

  const tabs: TabItem[] = tables.slice(0, 4).map((table, index) => ({
    id: index.toString(),
    title: table.title.replace("قیمت میلگرد ", ""),
  }));

  const columns: Column<RebarRow>[] = [
    {
      key: "type",
      title: "نوع میلگرد",
      width: "25%",
      renderCell: (_, row) => (
        <div className="font-medium text-gray-900 dark:text-gray-100">
          {row.values[0]}
        </div>
      ),
    },
    {
      key: "condition",
      title: "حالت",
      width: "15%",
      renderCell: (_, row) => row.values[1],
    },
    {
      key: "analysis",
      title: "آنالیز",
      width: "10%",
      renderCell: (_, row) => row.values[2],
    },

    {
      key: "update",
      title: "بروزرسانی",
      width: "10%",
      renderCell: (_, row) => row.lastUpdate,
      responsive: true,
    },

    {
      key: "price",
      title: "قیمت (تومان)",
      width: "15%",
      renderCell: (_, row) => (
        <span className="font-bold text-gray-900 dark:text-gray-100">
          {row.price}
        </span>
      ),
    },

    {
      key: "volatility",
      title: "نوسان",
      width: "10%",
      renderCell: (_, row) => (
        <span
          className={`font-medium ${
            row.priceVolatility > 0
              ? "text-green-600"
              : row.priceVolatility < 0
              ? "text-red-600"
              : "text-gray-600"
          }`}
        >
          {row.priceVolatility > 0 ? "+" : ""}
          {row.priceVolatility}
        </span>
      ),
      responsive: true,
    },
    {
      key: "chart",
      title: "نمودار",
      width: "10%",
      renderCell: (_, row) => (
        <div className="flex items-center justify-center">
          <img
            src={row.chart}
            alt="price chart"
            className="w-8 h-6 object-contain"
          />
        </div>
      ),
      responsive: true,
    },
  ];

  const renderExpandableContent = (row: RebarRow) => (
    <div className="p-4 bg-gray-50 dark:bg-gray-800">
      <div className="flex flex-row gap-2">
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
          آخرین بروزرسانی
        </span>
        <span className="text-sm text-gray-900 dark:text-gray-100">
          {row.lastUpdate}
        </span>
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-7xl mx-auto">
      <ExpandableTable
        data={currentTable.rows}
        columns={columns}
        expandable={true}
        expandableContent={renderExpandableContent}
        expandableColumnTitle="بیشتر"
        tabs={tabs}
        activeTab={activeTab.toString()}
        onTabChange={(tabId) => setActiveTab(parseInt(tabId))}
        className="bg-white dark:bg-gray-900 rounded-lg shadow-lg"
        headerClassName="bg-green-600 text-white"
        rowClassName="hover:bg-green-50 dark:hover:bg-green-900/10"
        cellClassName="border-b border-gray-200 dark:border-gray-700"
        expandableRowClassName="bg-gray-50 dark:bg-gray-800"
        expandableCellClassName="border-b border-gray-200 dark:border-gray-700 text-center "
        stickyHeader={true}
        maxHeight="600px"
        onRowClick={(row) => console.log("Row clicked:", row)}
        rowKey="rowId"
        responsiveBreakpoint="md"
        dir="rtl"
      />
    </div>
  );
};

export default Table;
