import { API } from "../_api";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}
