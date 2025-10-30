

export const createTransaction = async (data) => {
  try{
    const response = await API.post("/transactions", data);
  } catch (error) {

  }
}