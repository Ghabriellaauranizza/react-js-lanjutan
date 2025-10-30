

export const createTransaction = async (data) => {
  try{
    const response = await API.post("/transactions", data);
    return response.data;
  } catch (error) {
    console.error("Error creating transaction:", error);
  }
}