import { Routes, Route } from "react-router-dom";
import Kezdolap from "./pages/Kezdolap";
import Bolygok from "./pages/Bolygok";
import Hozzaadas from "./pages/Hozzaadas";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Kezdolap />} />
      <Route path="/bolygok" element={<Bolygok />} />
      <Route path="/hozzaadas" element={<Hozzaadas />} />
    </Routes>
  );
}

export default App;