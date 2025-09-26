import type { Order } from "@/types/order.types";
import type { PortfolioItem } from "@/types/portfolio.types";
import type { TradeItems } from '@/types/trade.types';

export const calculatePortfolio = (userOrders: Order[], pairs: TradeItems) => {
  const portfolioMap = new Map<
    string,
    {
      totalAmount: number;
      totalInvested: number;
      transactions: Order[];
    }
  >();

  userOrders
    .filter((order) => order.type === "buy")
    .forEach((order) => {
      const existing = portfolioMap.get(order.symbol) || {
        totalAmount: 0,
        totalInvested: 0,
        transactions: [],
      };

      portfolioMap.set(order.symbol, {
        totalAmount: existing.totalAmount + order.amount,
        totalInvested: existing.totalInvested + order.amount * order.price,
        transactions: [...existing.transactions, order],
      });
    });

  const portfolioArray: PortfolioItem[] = Array.from(
    portfolioMap.entries(),
  ).map(([symbol, data]) => {
    const averagePrice = data.totalInvested / data.totalAmount;
    const currentPrice = pairs[symbol]?.price || averagePrice;
    const currentValue = data.totalAmount * currentPrice;
    const profit = currentValue - data.totalInvested;
    const profitPercentage =
      data.totalInvested > 0 ? (profit / data.totalInvested) * 100 : 0;

    return {
      symbol,
      amount: data.totalAmount,
      averagePrice,
      currentPrice,
      currentValue,
      totalInvested: data.totalInvested,
      profit,
      profitPercentage,
    };
  });

  return portfolioArray;
};

export const calculateTotalValue = (portfolio: PortfolioItem[]) =>
  portfolio.reduce((sum, item) => sum + item.currentValue, 0);
export const calculateTotalInvest = (portfolio: PortfolioItem[]) =>
  portfolio.reduce((sum, item) => sum + item.totalInvested, 0);
