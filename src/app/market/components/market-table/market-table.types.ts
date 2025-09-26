import type { OrderType } from "@/types/order.types";
import type { TradeItems } from '@/types/trade.types';

export type MarketTableProps = {
  data: TradeItems;
  cryptoPairs: string[];
  onTradeClick: (symbol: string, type: OrderType) => void;
};
