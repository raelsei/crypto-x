import { API_URL } from "@/config";
import type { Order } from "@/types/order.types";

export const getOrders = async (userid: string) => {
  try {
    const response = await fetch(`${API_URL}/orders?userid=${userid}`);
    return response.json();
  } catch (e) {
    console.error(e);
  }
};

export const createOrder = async (order: Order) => {
  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(order),
    });
    return response.json();
  } catch (e) {
    console.error(e);
  }
};
