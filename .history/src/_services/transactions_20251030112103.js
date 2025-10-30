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

export const getBooks = async () => {
  try {
    const { data } = await API.get("/books", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return data.data;
  } catch (error) {
    console.error("Gagal mengambil data buku:", error);
    throw error;
  }
};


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