import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getBooks } from "../../../_services/books";
import { createTransaction } from "../../../_services/transactions";

export default function CreateTransactions() {
  //
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    order_number: "",
    customer_id: "",
    book_id: "",
    total_amount: "",
  });

  const navigate = useNavigate();

  // Ambil data buku untuk select
  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksData = await getBooks();
        setBooks(booksData);
      } catch (error) {
        console.error("Gagal memuat data buku:", error);
      }
    };
    fetchData();
  }, []);

  // Handle perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createTransaction(formData);
      alert("Transaksi berhasil dibuat!");
      navigate("/admin/transactions");
    } catch (error) {
      console.error("Gagal membuat transaksi:", error);
      alert("Error creating transaction");
    }
  };

  // Debug
  console.log(formData);

  return (
    <>
      <section className="bg-white dark:bg-gray-900">
        <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Create New Transaction
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">

              {/* ORDER NUMBER */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="order_number"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Order Number
                </label>
                <input
                  type="text"
                  name="order_number"
                  id="order_number"
                  value={formData.order_number}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  placeholder="e.g. ORD-00123"
                  required
                />
              </div>

              {/* CUSTOMER ID */}
              <div className="w-full">
                <label
                  htmlFor="customer_id"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Customer ID
                </label>
                <input
                  type="number"
                  name="customer_id"
                  id="customer_id"
                  value={formData.customer_id}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  placeholder="Masukkan ID Customer"
                  required
                />
              </div>

              {/* BOOK ID */}
              <div className="w-full">
                <label
                  htmlFor="book_id"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Book
                </label>
                <select
                  id="book_id"
                  name="book_id"
                  value={formData.book_id}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  required
                >
                  <option value="">--- Select Book ---</option>
                  {books.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* TOTAL AMOUNT */}
              <div className="w-full">
                <label
                  htmlFor="total_amount"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Total Amount
                </label>
                <input
                  type="number"
                  name="total_amount"
                  id="total_amount"
                  value={formData.total_amount}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-indigo-500 dark:focus:border-indigo-500"
                  placeholder="e.g. 150000"
                  required
                />
              </div>

            </div>

            <div className="flex items-center space-x-4">
              <button
                type="submit"
                className="text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800"
              >
                Create Transaction
              </button>

              <button
                type="reset"
                className="text-gray-600 inline-flex items-center hover:text-white border border-gray-600 hover:bg-gray-600 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-gray-500 dark:text-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-900"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
