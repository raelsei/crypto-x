"use client";
import { useState } from "react";
import { toast } from "sonner";
import { initialCryptoPairs } from "@/app/constants/crypto";
import { MarketTable } from "@/app/market/components/market-table/market-table";
import { ConnectionStatusBadge } from "@/components/connection-status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCryptoSocket } from "@/hooks";
import { formatPrice } from "@/lib/utils";
import { createOrder } from "@/services/order";
import { useAuthStore } from "@/stores/auth-store";
import type { OrderType } from "@/types/order.types";
import type { TradeItems } from '@/types/trade.types';

export const MarketDashboard = () => {
  const [selectedCoin, setSelectedCoin] = useState<string | null>(null);
  const [tradeType, setTradeType] = useState<OrderType>("buy");
  const [tradeAmount, setTradeAmount] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { user } = useAuthStore();

  const { data, connectionStatus } = useCryptoSocket({
    pairs: initialCryptoPairs,
  });

  const prices = data as TradeItems;

  const openTradeDialog = (symbol: string, type: OrderType) => {
    setSelectedCoin(symbol);
    setTradeType(type);
    setTradeAmount("");
    setIsDialogOpen(true);
  };

  const handleTrade = async () => {
    if (!selectedCoin || !tradeAmount) return;

    const coinData = prices[selectedCoin];
    const amount = parseFloat(tradeAmount);

    if (coinData && user?.id) {
      try {
        const orderPayload = {
          userid: user?.id,
          symbol: selectedCoin,
          amount: amount,
          price: coinData.price,
          type: tradeType,
          timestamp: new Date().toISOString(),
        };

        await createOrder(orderPayload);

        toast.success("Order created successfully");
      } catch (error) {
        toast.error("Error creating order");
      }
    }

    setIsDialogOpen(false);
    setTradeAmount("");
  };

  const calculateTotal = () => {
    if (!selectedCoin || !tradeAmount) return "0.00";
    const coinData = prices[selectedCoin];
    const amount = parseFloat(tradeAmount) || 0;
    return coinData ? (amount * coinData.price).toFixed(2) : "0.00";
  };

  return (
    <div className="mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Crypto Market</h1>
        <ConnectionStatusBadge status={connectionStatus} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Trade Crypto</CardTitle>
        </CardHeader>
        <CardContent className="px-2 md:px-6">
          <MarketTable
            data={prices}
            cryptoPairs={initialCryptoPairs}
            onTradeClick={openTradeDialog}
          />
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <span>{selectedCoin ? selectedCoin : ""}</span>
              <Badge>BUY</Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {selectedCoin && prices[selectedCoin] && (
              <div className="bg-muted p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Current Price:
                  </span>
                  <span className="font-bold text-lg">
                    ${formatPrice(prices[selectedCoin].price)}
                  </span>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="amount">
                Amount ({selectedCoin ? selectedCoin : ""})
              </Label>
              <Input
                id={`amount-${selectedCoin}`}
                type="number"
                placeholder="0.00"
                value={tradeAmount}
                onChange={(e) => setTradeAmount(e.target.value)}
                step="0.0001"
                min="0"
              />
            </div>

            {tradeAmount && selectedCoin && prices[selectedCoin] && (
              <div className="bg-muted p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    {tradeType === "buy" ? "Total Cost:" : "Total Revenue:"}
                  </span>
                  <span className="font-bold text-lg text-primary">
                    ${calculateTotal()}
                  </span>
                </div>
              </div>
            )}

            <div className="flex space-x-2 pt-4">
              <Button
                onClick={handleTrade}
                className="flex-1"
                disabled={!tradeAmount || parseFloat(tradeAmount) <= 0}
              >
                Buy
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="text-center text-sm text-muted-foreground border-t pt-6">
        <p>Live trade data from Binance WebSocket API</p>
      </div>
    </div>
  );
};
