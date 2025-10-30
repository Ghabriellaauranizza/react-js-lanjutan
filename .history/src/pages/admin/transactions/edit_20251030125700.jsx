import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBooks } from "../../../_services/books";
import { getUsers } from "../../../_services/users";
import { showTransaction, updateTransaction } from "../../../_services/transactions";

export default function TransactionEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);

  const [formData, setFormData] = useState({
    order_number: "",
    customer_id: "",
    book_id: "",
    total_amount: 0,
    status: "",
    _method: "PUT",
  });

  useEffect(() => {
    const fetchData = async () => {
      const [booksData, usersData, transactionData] = await Promise.all([
        getBooks(),
        getUsers(),
        showTransaction(id),
      ]);

      setBooks(booksData);
      setUsers(usersData);

      setFormData({
        order_number: transactionData.order_number,
        customer_id: transactionData.customer_id,
        book_id: transactionData.book_id,
        total_amount: transactionData.total_amount,
        status: transactionData.status,
        _method: "PUT",
      });
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();
      for (const key in formData) {
        payload.append(key, formData[key]);
      }

      await updateTransaction(id, payload);
      navigate("/admin/transactions");
    } catch (error) {
      console.log(error.response?.data);
      alert("Error updating transaction");
    }
  };

  return (
    <>
      <section className="bg-white dark:bg-gray-900">
        <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            Edit Transaction
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">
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
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                  placeholder="e.g. ORD12345"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="customer_id"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Customer
                </label>
                <select
                  id="customer_id"
                  name="customer_id"
                  value={formData.customer_id}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                >
                  <option value="">---Select Customer---</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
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
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                >
                  <option value="">---Select Book---</option>
                  {books.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.name}
                    </option>
                  ))}
                </select>
              </div>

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
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
                  placeholder="e.g. 300000"
                  required
                />
              </div>

              <div className="w-full">
                <label
                  htmlFor="status"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
                >
                  <option value="">---Select Status---</option>
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                type="submit"
                className="text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                Save Data
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
