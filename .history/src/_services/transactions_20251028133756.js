import { API } from "../_api";


export const createTransaction = async (data) => {
  try{
    const response = await API.post("/transactions", data, {
      // untuk token
      headers: {
        ""
      }
    });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}