import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

/**
 * Komponen Dashboard Admin
 * Menampilkan total data dari beberapa endpoint API:
 * - Total buku
 * - Total transaksi
 * - Total user
 * Berdasarkan ID admin (jika dibutuhkan oleh endpoint)
 */
export default function AdminDashboard() {
  // Ambil ID dari URL (contoh: /admin/dashboard/:id)
  const { id } = useParams();

  // State untuk menyimpan jumlah total data
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalTransactions: 0,
    totalUsers: 0,
  });

  // State tambahan untuk loading & error handling
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * useEffect akan jalan sekali saat halaman pertama kali dibuka
   * atau ketika parameter `id` berubah.
   */
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Contoh endpoint API kamu (ganti sesuai backend-mu)
        const booksUrl = `http://localhost:5000/api/books?admin_id=${id}`;
        const transactionsUrl = `http://localhost:5000/api/transactions?admin_id=${id}`;
        const usersUrl = `http://localhost:5000/api/users?admin_id=${id}`;

        // Panggil semua API sekaligus biar lebih cepat
        const [booksRes, transactionsRes, usersRes] = await Promise.all([
          fetch(booksUrl),
          fetch(transactionsUrl),
          fetch(usersUrl),
        ]);

        // Ubah ke JSON
        const [books, transactions, users] = await Promise.all([
          booksRes.json(),
          transactionsRes.json(),
          usersRes.json(),
        ]);

        // Set hasilnya ke state (pakai length dari array)
        setStats({
          totalBooks: books.length,
          totalTransactions: transactions.length,
          totalUsers: users.length,
        });
      } catch (err) {
        setError("Gagal memuat data. Pastikan server backend aktif.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [id]); // akan jalan ulang kalau ID berubah

  // Tampilan loading
  if (loading) {
    return <p className="p-5 text-gray-500">Loading data...</p>;
  }

  // Tampilan error
  if (error) {
    return <p className="p-5 text-red-500">{error}</p>;
  }

  // Tampilan utama dashboard
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">
        Dashboard Admin (ID: {id})
      </h1>

      <div className="grid grid-cols-3 gap-5 mb-10">
        <div className="p-5 bg-green-100 rounded shadow">
          <h2 className="font-semibold">Total Books</h2>
          <p className="text-2xl">{stats.totalBooks}</p>
        </div>

        <div className="p-5 bg-blue-100 rounded shadow">
          <h2 className="font-semibold">Total Transactions</h2>
          <p className="text-2xl">{stats.totalTransactions}</p>
        </div>

        <div className="p-5 bg-yellow-100 rounded shadow">
          <h2 className="font-semibold">Total Users</h2>
          <p className="text-2xl">{stats.totalUsers}</p>
        </div>
      </div>
    </div>
  );
}
