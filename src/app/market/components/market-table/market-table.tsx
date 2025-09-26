"use client";
import type React from "react";
import { TrendIcon } from "@/components/trend-icon";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPrice, formatVolume } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import type { MarketTableProps } from "./market-table.types";

export const MarketTable: React.FC<MarketTableProps> = ({
  data,
  cryptoPairs,
  onTradeClick,
}) => {
  const { isAuthenticated } = useAuthStore();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Symbol</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Trend</TableHead>
          <TableHead className=" not-md:hidden">Trade Volume</TableHead>
          {isAuthenticated && (
            <TableHead className="w-20">Actions</TableHead>
          )}
        </TableRow>
      </TableHeader>
      <TableBody>
        {cryptoPairs.map((pair) => {
          const symbol = pair.toUpperCase();
          const coinData = data[symbol];

          return (
            <TableRow key={symbol} className="hover:bg-muted/50">
              <TableCell>
                <div className="flex items-center space-x-2">
                  <span className="font-bold md:text-lg">{symbol}</span>
                </div>
              </TableCell>

              <TableCell>
                {coinData ? (
                  <div className="font-mono md:text-lg font-semibold">
                    ${formatPrice(coinData.price)}
                  </div>
                ) : (
                  <div className="h-6 w-20 bg-muted animate-pulse rounded"></div>
                )}
              </TableCell>

              <TableCell>
                {coinData ? (
                  <div className="flex items-center space-x-2">
                    <TrendIcon trend={coinData.trend} />
                  </div>
                ) : (
                  <div className="h-6 w-16 bg-muted animate-pulse rounded"></div>
                )}
              </TableCell>

              <TableCell className="hidden md:block">
                {coinData ? (
                  <div className="font-mono md:text-lg">
                    {formatVolume(coinData.quantity)}
                  </div>
                ) : (
                  <div className="h-6 w-16 bg-muted animate-pulse rounded"></div>
                )}
              </TableCell>

              {isAuthenticated && (
                <TableCell>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      onClick={() => onTradeClick(symbol, "buy")}
                      disabled={!coinData}
                    >
                      Buy
                    </Button>
                  </div>
                </TableCell>
              )}
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};
