import { useEffect, useState } from "react";

export default function Dashboard() {
  // const AdminDashboard = () => {
  //   const [stats, setStats] = useState({
  //     totalBooks: 0,
  //     totalTransactions: 0,
  //     totalUsers: 0,
  //   });

  //   useEffect(() => {
  //     // Simulasi fetch data dari backend
  //     setStats({
  //       totalBooks: 120,
  //       totalTransactions: 75,
  //       totalUsers: 45,
  //     });
  //   }, []);

    return (
      <>
        <h1> Dashboard Admin</h1>
        <div className="p-5">
          <h1 className="text-2xl font-bold mb-5">Dashboard Admin</h1>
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
          <GenreRecommendation />
        </div>
      </>
    );
  };
}
