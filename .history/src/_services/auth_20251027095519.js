import { API } from "../_api";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post('/login' )
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}
