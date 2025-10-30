import { useState } from "react";
import { useParams } from "react-router-dom";

export default function Dashboard() {
const { id } = useParams();
// stock produkk
  const [quantity, setQuantity] = useState(1);


  // tambah data (beli bukuu
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      // menegcek apakah sudah login
      if (!accessToken) {
        navigate("/login");
        alert("Please login to continue purchasing.");
        return;
      }
  
      // proses pembelian buku
      try {
        const payload = {
          book_id: id,
          quantity: quantity,
        };
  
        await createTransaction(payload);
        alert("Transaction successful!");
      } catch (error) {
        console.error(error);
        throw error
      }
    };


    return (
      <>
        <div className="p-5">
          <h1 className="text-2xl font-bold mb-5">Dashboard Admin</h1>
          <div className="grid grid-cols-3 gap-5 mb-10">
            <div className="p-5 bg-green-100 rounded">
              Total Books:
            </div>
            <div className="p-5 bg-blue-100 rounded">
              Total Transactions: 
            </div>
            <div className="p-5 bg-yellow-100 rounded">
              Total Users: 
            </div>
          </div>
          {/* <GenreRecommendation /> */}
        </div>
      </>
    );
  };

