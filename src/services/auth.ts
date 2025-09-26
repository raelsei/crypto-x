import { API_URL } from "@/config";

export const login = async (email: string, password: string) => {
  try {
    const response = await fetch(
      `${API_URL}/users?email=${email}&password=${password}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    const data = await response.json();
    return data[0];
  } catch (e) {
    console.error("Auth Error:", e);
  }
};
