export type OrderType = "buy";

export type Order = {
  userid: string;
  symbol: string;
  amount: number;
  price: number;
  type: OrderType;
  timestamp: string;
};
