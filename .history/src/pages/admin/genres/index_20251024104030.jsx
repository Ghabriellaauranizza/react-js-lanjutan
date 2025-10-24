import { useState } from "react";

export default function AdminGenres() {
  // menyimpan daftar genre dari API
  const [genre, setGenres] = useState([]);

  // menyimpan input nama genre baru

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900 p-5">
        <div className="bg-white dark:bg-gray-800 shadow-md sm:rounded-lg p-5">
          {/* Judul halaman */}
          <h1 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Manage Genres
          </h1>

          {/* Form untuk membuat genre baru */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-3 mb-6"
          >
            <input
              type="text"
              placeholder="Enter genre name"
              value={name}
              onChange={(e) => setName(e.target.value)} // setiap input berubah → update state name
              required
              className="border border-gray-300 text-sm rounded-lg p-2 w-full dark:bg-gray-700 dark:text-white"
            />
            <button
              type="submit"
              disabled={loading} // tombol dikunci saat loading
              className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300"
            >
              {loading ? "Saving..." : "Add"}{" "}
              {/* tampilkan teks sesuai status */}
            </button>
          </form>

          {/* Tabel daftar genre */}
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Genre Name</th>
              </tr>
            </thead>
            <tbody>
              {/* Jika ada data genre */}
              {genres.length > 0 ? (
                genres.map((genre, index) => (
                  <tr key={genre.id} className="border-b dark:border-gray-700">
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">
                      {genre.name}
                    </td>
                  </tr>
                ))
              ) : (
                // Jika tidak ada data genre
                <tr>
                  <td colSpan="2" className="text-center py-4 text-gray-400">
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
