import Home from "./pages/Home"
import{ Route, Routes } from "react-router-dom";
import Favorite from "./pages/Favorite";
import NavBar from "./component/NavBar";
import "./css/App.css"
import { MovieProvider } from "./context/MovieContext";
function App() {


  return (
    <>
  <MovieProvider>
    <NavBar />
    <main className="main-content">

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favorite" element={<Favorite />} />

    </Routes>

    </main>
      
          
  </MovieProvider>
    </>
  )
}

export default App
