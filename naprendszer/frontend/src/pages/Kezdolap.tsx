import { Link } from "react-router-dom";
import "../App.css";

function Kezdolap() {
  return (
    <div className="start">
      <div className="start-content">
        <h1>A naprendszer bolygói</h1>

        <Link
          to="/bolygok"
          className="btn btn-secondary me-3"
        >
          Égitest törlése
        </Link>

        <Link
          to="/hozzaadas"
          className="btn btn-secondary"
        >
          Új égitest rögzítése
        </Link>
      </div>
    </div>
  );
}

export default Kezdolap;
