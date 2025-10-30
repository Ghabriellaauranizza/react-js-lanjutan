import { API } from "../_api";

export const getUsers = async () => {
  const { data } = await API.get("/transactions", {
    // untuk token
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
    }
  });
  return data.data;
}