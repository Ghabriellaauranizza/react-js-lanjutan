import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/public"


function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Pub}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
