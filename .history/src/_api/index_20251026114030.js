import axios from "axios"


// menampilkkkan cover bukku
const url = "http://127.0.0.1:8000";


const API = axios.create({
  baseURL: `${url}/api`,

})

// const unttuk storage
export const bookImageStorage = `$url/storage`;
