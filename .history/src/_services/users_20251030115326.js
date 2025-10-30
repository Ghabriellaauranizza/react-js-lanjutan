import { API } from "../_api";

export const getUsers = async () => {
  const { data } = await API.get("/users", {
    // untuk token
    headers: {
      "Authorization": `Bearer ${localStorage.getItem("token")}`,
    }
  });
  return data.data;
}

export const createAuthors = async (data) => {
  try {
    const response = await API.post("/authors", data, {
      // untuk token
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      }
    });
    return response.data;
  } catch (error) {
    console.error("Error creating author:", error);
    throw error;
  }
};

export const updateAuthor = async (id, data) => {
  try {
    const response = await API.post(`/authors/${id}`, data) // ✅ FIXED
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const deleteAuthor = async (id) => {
  try {
    await API.delete(`/authors/${id}`)
  } catch (error) {
    console.log(error)
    throw error
  }
}
