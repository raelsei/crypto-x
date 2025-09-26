"use client";

import { useMemo } from "react";
import { ConnectionStatusBadge } from "@/components/connection-status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePortfolio } from "../../hooks/use-portfolio";
import { PortfolioTable } from "../portfolio-table";
import {
  calculateTotalInvest,
  calculateTotalValue,
} from "./portfolio-dashboard.utils";

export const UserDashboard = () => {
  const { portfolio, connectionStatus } = usePortfolio();

  const { totalValue, totalInvested, totalProfit, profitPercentage } =
    useMemo(() => {
      const totalValue = calculateTotalValue(portfolio);
      const totalInvested = calculateTotalInvest(portfolio);
      const totalProfit = totalValue - totalInvested;
      const profitPercentage =
        totalInvested > 0 ? (totalProfit / totalInvested) * 100 : 0;
      return {
        totalValue,
        totalInvested,
        totalProfit,
        profitPercentage,
      };
    }, [portfolio]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <ConnectionStatusBadge status={connectionStatus} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Portfolio Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toFixed(2)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Invested
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${totalInvested.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total PNL
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div
                className={`text-2xl font-bold ${totalProfit >= 0 ? "text-green-500" : "text-red-500"}`}
              >
                ${totalProfit.toFixed(2)}
              </div>
              <Badge variant={totalProfit >= 0 ? "default" : "destructive"}>
                {profitPercentage >= 0 ? "+" : ""}
                {profitPercentage.toFixed(2)}%
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          {portfolio.length > 0 ? (
            <PortfolioTable assets={portfolio} />
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No holdings found. Start trading to build your portfolio!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
