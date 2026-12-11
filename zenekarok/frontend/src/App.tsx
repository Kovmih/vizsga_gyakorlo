import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Kezdolap from "./pages/Kezdolap";
import Zenekarok from "./pages/Zenekarok";
import UjZenekar from "./pages/UjZenekar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Kezdolap />} />
          <Route path="/zenekarok" element={<Zenekarok />} />
          <Route path="/ujzenekar" element={<UjZenekar />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;