import { useEffect, useState } from "react";
import { useCryptoSocket } from "@/hooks";
import { getOrders } from "@/services/order";
import { useAuthStore } from "@/stores/auth-store";
import type { Order } from "@/types/order.types";
import type { PortfolioItem } from "@/types/portfolio.types";
import type { TradeItems } from "@/types/trade.types";
import { calculatePortfolio } from "../components/portfolio-dashboard";

export const usePortfolio = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const { user } = useAuthStore();

  const portfolioSymbols = portfolio.map((item) => item.symbol);

  const { data, connectionStatus } = useCryptoSocket({
    pairs: portfolioSymbols,
  });

  const pairs = data as TradeItems;

  useEffect(() => {
    const fetchUserOrders = async () => {
      if (!user?.id || !pairs) {
        return;
      }
      const userOrders = await getOrders(user.id);
      if (userOrders) {
        setOrders(userOrders);
        setPortfolio(calculatePortfolio(userOrders, pairs));
      }
    };
    fetchUserOrders();
  }, [user?.id]);

  useEffect(() => {
    if (Object.keys(pairs).length > 0) {
      const portfolio = calculatePortfolio(orders, pairs);
      setPortfolio(portfolio);
    }
  }, [pairs, orders]);

  return { portfolio, connectionStatus };
};
