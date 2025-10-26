import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getGenres, updateGenre } from "../../../_services/genres";

export default function GenreEdit() {
  //
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

 //
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Promise.all meskipun cuma satu request
        const [genreData] = await Promise.all([
          getGenreById(id)]);

        setFormData({
          name: genreData.name,
          description: genreData.description,
          _method: "PUT",
        });
      } catch (error) {
        console.log(error.response?.data || error.message);
        alert("Error fetching genre data");
      }
    };

    fetchData();
  }, [id]);


  // 
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "cover_photo") {
      setFormData({
        ...formData,
        cover_photo: files[0],
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };


  // 
  const handleSubmit = async (e) => {
      e.preventDefault();
  
      try {
        const payload = new FormData();
  
        for (const key in formData) {
          if (key === "cover_photo") {
            if (formData.cover_photo instanceof File) {
              payload.append("cover_photo", formData.cover_photo);
            }
          } else {
            payload.append(key, formData[key]);
          }
        }
  
        await updateGenre(id, payload);
        navigate("/admin/books");
      } catch (error) {
        console.log(error.response?.data); // cek detail error Laravel
        alert("Error updating book");
      }
    };
  

  return (
    <section className="p-4 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Add New Genre</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            className="border p-2 w-full rounded-md"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            className="border p-2 w-full rounded-md"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="flex items-center space-x-4">
              <button
                type="submit"
                className="text-white bg-indigo-700 border border-indigo-700 hover:bg-indigo-600 hover:shadow-md hover:-translate-y-0.5 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-200 ease-in-out dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800"
              >
                Save
              </button>
              <button
                type="reset"
                className="text-gray-700 bg-white border border-gray-400 hover:bg-gray-200 hover:shadow-md hover:-translate-y-0.5 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-all duration-200 ease-in-out"
              >
                Reset
              </button>
            </div>
      </form>
    </section>
  );
}