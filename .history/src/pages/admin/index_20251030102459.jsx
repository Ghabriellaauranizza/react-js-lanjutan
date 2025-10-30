import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../../_api";

export default function Dashboard() {
  const navigate = useNavigate();

  // ✅ State untuk menampung total statistik
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalTransactions: 0,
    totalUsers: 0,
  });

  // ✅ Ambil data admin dari localStorage (diset waktu login)
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const adminId = userInfo?.id; // pastikan sesuai dengan struktur datamu (id atau user_id)

  // ✅ Jika belum login (token atau adminId tidak ada), paksa login ulang
  useEffect(() => {
    if (!localStorage.getItem("token") || !adminId) {
      alert("Please login first!");
      navigate("/login");
    }
  }, [adminId, navigate]);

  // ✅ Ambil data statistik dari API berdasarkan admin_id
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Contoh endpoint-nya — sesuaikan sama backend kamu
        const [booksRes, transRes, usersRes] = await Promise.all([
          API.get(`/books?admin_id=${adminId}`),
          API.get(`/transactions?admin_id=${adminId}`),
          API.get(`/users?admin_id=${adminId}`),
        ]);

        // Update hasil ke state
        setStats({
          totalBooks: booksRes.data.length,
          totalTransactions: transRes.data.length,
          totalUsers: usersRes.data.length,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    if (adminId) fetchStats();
  }, [adminId]);

  return (
    <>
      <div className="p-5">
        {/* Judul halaman */}
        <h1 className="text-2xl font-bold mb-5">Dashboard Admin</h1>

        {/* Kartu Statistik */}
        <div className="grid grid-cols-3 gap-5 mb-10">
          <div className="p-5 bg-green-100 rounded text-center font-semibold">
            Total Books: {stats.totalBooks}
          </div>
          <div className="p-5 bg-blue-100 rounded text-center font-semibold">
            Total Transactions: {stats.totalTransactions}
          </div>
          <div className="p-5 bg-yellow-100 rounded text-center font-semibold">
            Total Users: {stats.totalUsers}
          </div>
        </div>

        {/* Kamu bisa tambahkan komponen lain di sini */}
        {/* <GenreRecommendation /> */}
      </div>
    </>
  );
}
