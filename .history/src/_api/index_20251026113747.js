import axios from "axios"


// menampilkkkan cover bukku
const url = "http://127.0.0.1:8000/api";


const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",

})

export default API