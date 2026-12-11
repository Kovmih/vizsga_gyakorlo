import { Link } from "react-router-dom";

function Kezdolap() {
  return (
    <div className="container-box mt-4 text-center">
      <h1 className="mb-4">A rock zene nagy csapatai</h1>

      <img
  src="/rocknroll.png"
  alt=""
  className="img-fluid mb-5"
  style={{
    maxWidth: "600px",
    width: "100%",
    display: "block",
    margin: "0 auto"
  }}
/>

      <div className="row">
        <div className="col">
          <Link
            to="/zenekarok"
            className="btn btn-secondary w-100"
          >
            Együttesek adatai
          </Link>
        </div>

        <div className="col">
          <Link
            to="/ujzenekar"
            className="btn btn-secondary w-100"
          >
            Együttesek adatainak felvitele
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Kezdolap;