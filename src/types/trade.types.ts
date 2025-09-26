export type ConnectionStatus = "connected" | "disconnected" | "error";

export type TradeItem = {
  symbol: string;
  price: number;
  quantity: number;
  tradeId: number;
  timestamp: Date;
  isBuyerMaker: boolean;
  trend: "up" | "down" | "neutral";
};

export type TradeItems = Record<string, TradeItem>;
