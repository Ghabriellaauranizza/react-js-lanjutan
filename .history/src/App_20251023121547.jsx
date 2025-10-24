import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/public"
import PublicLayout from "./layout/public"


function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout/>}/>
          <Route path="books" element={<Books />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
