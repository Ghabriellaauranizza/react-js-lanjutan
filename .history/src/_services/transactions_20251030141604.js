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

export const createTransactions = async (data) => {
  try {
    const response = await API.post("/transactions", data, {
      // untuk token
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error creating tranaction:", error);
    throw error;
  }
};

export const updateUser = async (id, data) => {
  try {
    const response = await API.post(`/users/${id}`, data) // ✅ FIXED
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const deleteUser = async (id) => {
  try {
    await API.delete(`/users/${id}`)
  } catch (error) {
    console.log(error)
    throw error
  }
}
