import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../../_api";

// ✅ Komponen kecil untuk menampilkan kartu statistik
const StatCard = ({ title, value, bgColor, icon }) => (
  <div
    className={`p-6 rounded-lg shadow-md text-center font-semibold text-gray-800 ${bgColor}`}
  >
    <div className="flex justify-center mb-2">{icon}</div>
    <p className="text-sm text-gray-700">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();

  // ✅ State untuk menampung total statistik
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalTransactions: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  // ✅ Ambil data admin dari localStorage (diset waktu login)
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const adminId = userInfo?.id;
  const token = localStorage.getItem("token");

  // ✅ Jika belum login, paksa login ulang
  useEffect(() => {
    if (!token || !adminId) {
      alert("Please login first!");
      navigate("/login");
    }
  }, [adminId, navigate, token]);

  // ✅ Ambil data statistik dari API berdasarkan admin_id
  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Kirim token di header biar tidak 401 (Unauthorized)
        const headers = { Authorization: `Bearer ${token}` };

        // Ambil data paralel dari tiga endpoint
        const [booksRes, transRes, usersRes] = await Promise.all([
          API.get(`/books?admin_id=${adminId}`, { headers }),
          API.get(`/transactions?admin_id=${adminId}`, { headers }),
          API.get(`/users?admin_id=${adminId}`, { headers }),
        ]);

        // Ambil datanya
        const books = booksRes.data || [];
        const transactions = transRes.data || [];
        const users = usersRes.data || [];

        // Hitung total revenue (jika ada field total_price)
        const totalRevenue = transactions.reduce(
          (acc, curr) => acc + parseFloat(curr.total_price || 0),
          0
        );

        // Update state
        setStats({
          totalBooks: books.length,
          totalTransactions: transactions.length,
          totalUsers: users.length,
          totalRevenue,
        });
      } catch (error) {
        console.error("❌ Error fetching stats:", error);
      }
    };

    if (adminId) fetchStats();
  }, [adminId, token]);

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Judul halaman */}
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Dashboard Admin
      </h1>

      {/* Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Books"
          value={stats.totalBooks}
          bgColor="bg-green-100"
          icon={
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6.253v11.494m-9-5.747h18"
              ></path>
            </svg>
          }
        />

        <StatCard
          title="Total Transactions"
          value={stats.totalTransactions}
          bgColor="bg-blue-100"
          icon={
            <svg
              className="w-8 h-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4h16M4 8h16M4 12h16M4 16h16"
              ></path>
            </svg>
          }
        />

        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          bgColor="bg-yellow-100"
          icon={
            <svg
              className="w-8 h-8 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 20h5v-2a4 4 0 00-4-4h-1m-6 6H7v-2a4 4 0 014-4h2m0 0a4 4 0 100-8 4 4 0 000 8z"
              ></path>
            </svg>
          }
        />

        <StatCard
          title="Total Revenue"
          value={`Rp ${stats.totalRevenue.toLocaleString("id-ID")}`}
          bgColor="bg-indigo-100"
          icon={
            <svg
              className="w-8 h-8 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 0V6m0 8v2m6-4h2M6 12H4m12.293-5.293l1.414-1.414M5.293 17.707l1.414-1.414m10.586 0l-1.414 1.414M6.707 6.707l-1.414 1.414"
              ></path>
            </svg>
          }
        />
      </div>
    </div>
  );
}
