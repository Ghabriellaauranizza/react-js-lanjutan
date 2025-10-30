// import { API } from "../_api";

// export const getTransactions = async () => {
//   const { data } = await API.get("/transactions", {
//     // untuk token
//     headers: {
//       "Authorization": `Bearer ${localStorage.getItem("token")}`,
//     }
//   });
//   return data.data;
// }


// export const deleteTransaction = async (id) => {
//   try {
//     await API.delete(`/transactions/${id}`, {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem("token")}`,
//       },
//     });
//   } catch (error) {
//     console.log(error);
//     throw error;
//   }
// };