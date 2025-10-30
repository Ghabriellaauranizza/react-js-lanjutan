import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/public"
import PublicLayout from "./layout/public"
import Books from "./pages/public/books"
import Login from "./pages/auth/login"
import Register from "./pages/auth/register"
import AdminLayout from "./layout/admin"
import Dashboard from "./pages/admin"
import AdminBooks from "./pages/admin/books"
import BookCreate from "./pages/admin/books/create"
import AdminGenres from "./pages/admin/genres"
import CreateGenre from "./pages/admin/genres/create"
import AdminAuthors from "./pages/admin/authors"
import CreateAuthor from "./pages/admin/authors/create"
import BookEdit from "./pages/admin/books/edit"
import ShowBook from "./pages/public/books/show"
import GenreEdit from "./pages/admin/genres/edit"
import AuthorEdit from "./pages/admin/authors/edit"
import AdminUsers from "./pages/admin/users"
import AdminTransactions from "./pages/admin/transactions"
import CreateTransaction from "./pages/admin/transactions/create"


function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC */}
          <Route element={<PublicLayout/>}> 
            <Route index element={<Home/>} />
             <Route path="books">
                <Route index element={<Books/>}/>
                <Route path="show/:id" element={<ShowBook />}/>
             </Route> 
          </Route> 

          {/* AUTH */}
          <Route path="login" element={<Login/>}/>
          <Route path="register" element={<Register />}/>  

          {/* ADMIN */}
          <Route path="admin" element={<AdminLayout />}>
             <Route index element={<Dashboard/>}/>

             <Route path="books">
                <Route index element={<AdminBooks/>}/>
                <Route path="create" element={<BookCreate />}/>
                <Route path="edit/:id" element={<BookEdit />}/>
             </Route> 

             <Route path="genres">
                <Route index element={<AdminGenres/>}/>
                <Route path="create" element={<CreateGenre />}/>
                <Route path="edit/:id" element={<GenreEdit />}/>
             </Route> 

             <Route path="authors">
                <Route index element={<AdminAuthors/>}/>
                <Route path="create" element={<CreateAuthor />}/>
                <Route path="edit/:id" element={<AuthorEdit />}/>
             </Route> 

             <Route path="users">
                <Route index element={<AdminUsers/>}/>
                {/* <Route path="create" element={<CreateUser />}/>
                <Route path="edit/:id" element={<UserEdit />}/> */}
             </Route> 

             <Route path="transactions">
                <Route index element={<AdminTransactions/>}/>
                <Route path="create" element={<CreateTransaction />}/>
                <Route path="edit/:id" element={<AuthorEdit />}/>
             </Route> 
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
