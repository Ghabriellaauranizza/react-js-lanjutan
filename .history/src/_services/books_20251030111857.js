import {API} from "../_api"

export const getBooks = async () => {
  export const getBooks = async () => {
  try {
    const { data } = await API.get("/books", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return data.data; // diasumsikan struktur respon: { data: [...] }
  } catch (error) {
    console.error("Gagal mengambil data buku:", error);
    throw error;
  }
};
}

// menambahkan header authorization
export const createBook = async (data) => {
  try {
    const response = await API.post("/books", data, {
      // untuk token
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      }
    })
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}


export const showBook = async (id) => {
  try {
    const {data} = await API.get(`/books/${id}`)
    return data.data
  } catch (error) {
    console.log(error);
    throw error
  }
}

export const updateBook = async (id, data) => {
  try {
    const response = await API.post(`/books/${id}`, data) // ✅ FIXED
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const deleteBook = async (id) => {
  try {
    await API.delete(`/books/${id}`)
  } catch (error) {
    console.log(error)
    throw error
  }
}
