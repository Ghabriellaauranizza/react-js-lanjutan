import { useEffect, useState } from "react";
import { getBooks } from "../../_services/books";
import { getTransactions } from "../../_services/transactions";
import { getUsers } from "../../_services/users"; // kalau ada endpoint user

export default function Dashboard() {
  const [bookCount, setBookCount] = useState(0);
  const [transactionCount, setTransactionCount] = useState(0);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ambil data buku
        const booksData = await getBooks();
        setBookCount(booksData.data?.length || 0);

        // Ambil data transaksi
        const transactionsData = await getTransactions();
        setTransactionCount(transactionsData.data?.length || 0);

        // Ambil data user (kalau ada endpoint-nya)
        const usersData = await getUsers();
        setUserCount(usersData.data?.length || 0);
      } catch (error) {
        console.error("Gagal memuat data dashboard:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="p-5">
        <h1 className="text-2xl font-bold mb-5 text-gray-800">Dashboard Admin</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-10">
          <div className="p-5 bg-green-100 rounded shadow">
            <p className="text-sm font-medium text-gray-600">Total Books</p>
            <p className="text-2xl font-bold text-gray-800 mt-2">{bookCount}</p>
          </div>

          <div className="p-5 bg-blue-100 rounded shadow">
            <p className="text-sm font-medium text-gray-600">Total Transactions</p>
            <p className="text-2xl font-bold text-gray-800 mt-2">{transactionCount}</p>
          </div>

          <div className="p-5 bg-yellow-100 rounded shadow">
            <p className="text-sm font-medium text-gray-600">Total Users</p>
            <p className="text-2xl font-bold text-gray-800 mt-2">{userCount}</p>
          </div>
        </div>

        {/* <GenreRecommendation /> */}
      </div>
    </>
  );
}
