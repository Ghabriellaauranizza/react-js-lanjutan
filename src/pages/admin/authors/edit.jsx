import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAuthors, updateAuthor } from "../../../_services/authors";

export default function AuthorEdit() {
  //
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
  });


  // 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [AuthorList] = await Promise.all([getAuthors()]);
        const authorData = AuthorList.find((g) => g.id === parseInt(id)); 
  
        if (!authorData) throw new Error("Genre not found");
  
        setFormData({
          name: authorData.name || "",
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
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };


  // 
  const handleSubmit = async (e) => {
      e.preventDefault();
  
      try {
        const payload = new FormData();
        for (const key in formData) {
          payload.append(key, formData[key]);
        }
  
        await updateAuthor(id, payload);
        navigate("/admin/authors");
      } catch (error) {
        console.log(error.response?.data || error.message);
        alert("Error updating genre");
      }
    };

  return (
    <>
      <section className="bg-white dark:bg-gray-900">
        <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Edit Author
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
              <div className="sm:col-span-2">
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  placeholder="Genre Name"
                  required
                />
              </div>

            </div>
            <div className="flex items-center space-x-4">
              <button
                type="submit"
                className="text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800"
              >
                Save Data
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}