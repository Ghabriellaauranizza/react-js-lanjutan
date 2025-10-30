import {API} from "../_api";

export const getGenres = async () => {
  const { data } = await API.get("/genres");
  return data.data;
};

export const createGenre = async (data) => {
  try {
    const response = await API.post("/genres", data, {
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
};


// update genre
export const updateGenre = async (id, data) => {
  try {
    const response = await API.post(`/genres/${id}`, data) // ✅ FIXED
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

// delete genre
export const deleteGenre = async (id) => {
  try {
    await API.delete(`/genres/${id}`)
  } catch (error) {
    console.log(error)
    throw error
  }
}

