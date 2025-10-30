import { API } from "../_api";

export const getTransactions = async () => {
  const { data } = await API.get("/transactions", {
    // untuk token
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
    }
  });
  return data.data;
}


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


export const updateTransaction = async (id, data) => {
  try {
    const response = await API.post(`/transactions/${id}`, data) // ✅ FIXED
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const deleteTransaction = async (id) => {
  try {
    await API.delete(`/transactions/${id}`)
  } catch (error) {
    console.log(error)
    throw error
  }
}