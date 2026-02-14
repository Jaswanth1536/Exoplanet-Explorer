import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/layout/Navbar";
import Home from "./pages/Home";
import PlanetDetails from "./pages/PlanetDetails";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/planet/:id" element={<PlanetDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
