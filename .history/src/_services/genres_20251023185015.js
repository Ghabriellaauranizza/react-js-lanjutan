import API from "../_api"

export const getGenres = async () => {
  const { data } = await API.get("/genres")
  return data.data
}

export const createGenre = async (bookData) => {
  try {
    const response = await API.post("/books", bookData)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}