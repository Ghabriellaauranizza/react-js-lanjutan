import { API } from "../_api";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post('/login', { email, password });
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}



// mengecek toke masih valid atau tidak
const useDecodeToken = (token) => {
  const { decodedTokken, isExpired } = useJwt(token);
}

