import API from "../_api";

// ✅ Ambil semua data author
export const getAuthors = async () => {
  const { data } = await API.get("/authors");
  return data.data;
};

// ✅ Tambah data author baru
export const createAuthors = async (data) => {
  try {
    const response = await API.post("/authors", data);
    return response.data;
  } catch (error) {
    console.error("Error creating author:", error);
    throw error;
  }
};
