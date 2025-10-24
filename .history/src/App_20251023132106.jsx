import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/public"
import PublicLayout from "./layout/public"
import Books from "./pages/public/books"
import Login from "./pages/auth/login"
import Register from "./pages/auth/register"
import AdminLayout from "./layout/admin"
import Dashboard from "./pages/admin"
import AdminBooks from "./pages/admin/books"


function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC */}
          <Route element={<PublicLayout/>}> 
            <Route index element={<Home/>} />
            <Route path="books" element={<Books />} />
          </Route> 

          {/* AUTH */}
          <Route path="login" element={<Login/>}/>
          <Route path="register" element={<Register />}/>  

          {/* ADMIN */}
          <Route path="admin" element={<AdminLayout />}>
             <Route index element={<Dashboard/>}/>

             <Route path="books">
                <Route index element={<AdminBooks/>}/>
                <Route path="create" index element={<Dashboard/>}/>
             </Route> 
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
