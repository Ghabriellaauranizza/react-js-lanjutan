import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

/**
 * Komponen AdminDashboard
 * Menampilkan data berdasarkan ID dari URL.
 */
export default function AdminDashboard() {
  // Ambil parameter `id` dari URL (contoh: /admin/dashboard/123 → id = 123)
  const { id } = useParams();

  // State untuk menyimpan data statistik dari API
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalTransactions: 0,
    totalUsers: 0,
  });

  // State untuk loading dan error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * useEffect dijalankan ketika `id` berubah (misal buka dashboard ID lain)
   */
  useEffect(() => {
    const fetchStatsById = async () => {
      try {
        setLoading(true); // mulai loading
        setError(null);   // reset error

        // Panggil API (ganti URL-nya sesuai backend kamu)
        const response = await fetch(`https://api.example.com/dashboard/${id}`);

        if (!response.ok) {
          throw new Error("Gagal mengambil data dari server");
        }

        const data = await response.json();

        // Set data ke state sesuai hasil dari backend
        setStats({
          totalBooks: data.totalBooks,
          totalTransactions: data.totalTransactions,
          totalUsers: data.totalUsers,
        });
      } catch (err) {
        // Tangani error
        setError(err.message);
      } finally {
        setLoading(false); // hentikan loading
      }
    };

    fetchStatsById();
  }, [id]); // efek dijalankan ulang kalau `id` berubah

  // Kalau masih loading, tampilkan teks "Loading..."
  if (loading) {
    return <p className="p-5 text-gray-600">Loading data...</p>;
  }

  // Kalau error, tampilkan pesan error
  if (error) {
    return <p className="p-5 text-red-500">Error: {error}</p>;
  }

  // Tampilkan data dari API
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">
        Dashboard Admin (ID: {id})
      </h1>

      <div className="grid grid-cols-3 gap-5 mb-10">
        <div className="p-5 bg-green-100 rounded">
          Total Books: {stats.totalBooks}
        </div>
        <div className="p-5 bg-blue-100 rounded">
          Total Transactions: {stats.totalTransactions}
        </div>
        <div className="p-5 bg-yellow-100 rounded">
          Total Users: {stats.totalUsers}
        </div>
      </div>
    </div>
  );
}
