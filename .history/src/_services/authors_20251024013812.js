import API from "../_api";

export const getAuthors = async () => {
  const { data } = await API.get("/genres");
  return data.data;
};

export const createAuthors = async (data) => {
  try {
    const response = await API.post("/genres", data); // ✅ perbaiki di sini
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
