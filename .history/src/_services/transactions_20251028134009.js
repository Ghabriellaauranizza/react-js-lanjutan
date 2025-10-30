import { API } from "../_api";

export


export const createTransaction = async (data) => {
  try{
    const response = await API.post("/transactions", data, {
      // untuk token
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      }
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}