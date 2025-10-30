// AdminDashboard.jsx
import { useEffect, useState } from "react";
import GenreRecommendation from "./GenreRecommendation";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalTransactions: 0,
    totalUsers: 0,
  });

  useEffect(() => {
    // Simulasi fetch data dari backend
    setStats({
      totalBooks: 120,
      totalTransactions: 75,
      totalUsers: 45,
    });
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">Dashboard Admin</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <div className="p-5 bg-green-100 rounded-lg shadow text-center">
          <h2 className="text-lg font-semibold mb-2">Total Books</h2>
          <p className="text-2xl font-bold">{stats.totalBooks}</p>
        </div>

        <div className="p-5 bg-blue-100 rounded-lg shadow text-center">
          <h2 className="text-lg font-semibold mb-2">Total Transactions</h2>
          <p className="text-2xl font-bold">{stats.totalTransactions}</p>
        </div>

        <div className="p-5 bg-yellow-100 rounded-lg shadow text-center">
          <h2 className="text-lg font-semibold mb-2">Total Users</h2>
          <p className="text-2xl font-bold">{stats.totalUsers}</p>
        </div>
      </div>

      <GenreRecommendation />
    </div>
  );
}
