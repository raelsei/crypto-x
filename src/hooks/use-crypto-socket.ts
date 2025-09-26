"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { WS_URL } from "@/config";
import type { ConnectionStatus, TradeItems } from '@/types/trade.types';


type WebSocketConfig = {
  pairs: string[];
};

type WebSocketReturn = {
  data: TradeItems;
  connectionStatus: ConnectionStatus;
  isConnected: boolean;
};

export const useCryptoSocket = ({
  pairs,
}: WebSocketConfig): WebSocketReturn => {
  const [data, setData] = useState<TradeItems>({});
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");
  const wsRef = useRef<WebSocket | null>(null);

  const pairsString = useMemo(() => pairs.join(","), [pairs]);

  const streams = pairs.map((pair) => `${pair.toLowerCase()}@trade`).join("/");

  useEffect(() => {
    if (!pairsString) {
      setConnectionStatus("disconnected");
      return;
    }

    if (wsRef.current) {
      wsRef.current.close();
    }

    try {
      setConnectionStatus("connected");
      wsRef.current = new WebSocket(`${WS_URL}/${streams}`);

      wsRef.current.onopen = () => {
        console.log("WebSocket connected");
        setConnectionStatus("connected");
      };

      wsRef.current.onmessage = (event: MessageEvent) => {
        try {
          const messageData = JSON.parse(event.data);
          const {
            s: symbol,
            t: tradeId,
            p: priceStr,
            q: quantityStr,
            T: tradeTime,
            m: isBuyerMaker,
          } = messageData;

          const price = parseFloat(priceStr);
          const quantity = parseFloat(quantityStr);

          setData((prev) => {
            const prevPrice = prev[symbol]?.price;
            const trend = prevPrice
              ? price > prevPrice
                ? "up"
                : price < prevPrice
                  ? "down"
                  : "neutral"
              : "neutral";

            return {
              ...prev,
              [symbol]: {
                symbol,
                price,
                quantity,
                tradeId,
                timestamp: new Date(tradeTime),
                isBuyerMaker,
                trend,
              },
            };
          });
        } catch (error) {
          console.warn("Error parsing WebSocket message:", error);
        }
      };

      wsRef.current.onclose = (event) => {
        console.log("WebSocket disconnected:", event.code);
        if (event.code !== 1000) {
          setConnectionStatus("error");
        } else {
          setConnectionStatus("disconnected");
        }
      };

      wsRef.current.onerror = (error) => {
        console.warn("WebSocket error:", error);
        setConnectionStatus("error");
      };
    } catch (error) {
      console.warn("Failed to create WebSocket connection:", error);
      setConnectionStatus("error");
    }

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [pairsString]);

  return {
    data,
    connectionStatus,
    isConnected: connectionStatus === "connected",
  };
};
