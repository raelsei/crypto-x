"use client";
import type React from "react";
import {
  TableBody,
  TableCell,
  Table as TableComponent,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrice } from "@/lib/utils";
import type { PortfolioTableProps } from "./portfolio-table.types";

export const PortfolioTable: React.FC<PortfolioTableProps> = ({ assets }) => {
  return (
    <TableComponent>
      <TableHeader>
        <TableRow>
          <TableHead>Symbol</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className='not-md:hidden'>Current Price</TableHead>
          <TableHead>Current Value</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {assets.map((item) => (
          <TableRow key={item.symbol} className="hover:bg-muted/50">
            <TableCell>
              <div className="flex items-center space-x-2">
                <span className="font-bold md:text-lg">{item.symbol}</span>
              </div>
            </TableCell>

            <TableCell>
              <div className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400">
                {item.amount.toFixed(6)}
              </div>
            </TableCell>

            <TableCell className='hidden md:block'>
              <div className="font-mono md:text-lg font-semibold">
                ${formatPrice(item.currentPrice)}
              </div>
            </TableCell>

            <TableCell>
              <div className="font-mono md:text-lg font-semibold">
                ${formatPrice(item.currentValue)}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </TableComponent>
  );
};
