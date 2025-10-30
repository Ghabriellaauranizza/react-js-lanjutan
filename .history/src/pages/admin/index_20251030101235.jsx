import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


export default function Dashboard() {
  // mengambil parameter id
  const { id } = useParams();

  // state untuk menyimpan statistik
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalTransactions: 0,
    totalUsers: 0,
  });

  // state untuk loading dan error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  useEffect (() => {
    const fetchStats = async () => {
      try {
        setLoading(true); //mulai loading
        setError(null); //reset error

        // memanggil API untuk mendapatkan statistik
        
      }
    };
    fetchStats();
  }, []);


  return (
    <>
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
        {/* <GenreRecommendation /> */}
      </div>
    </>
  );
}
