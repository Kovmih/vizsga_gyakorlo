import { useEffect, useState } from "react";
import api from "../services/api";

function Bolygok() {
  const [bolygok, setBolygok] = useState<any[]>([]);

  useEffect(() => {
    api.get("/bolygok")
      .then((res) => {
        setBolygok(res.data);
      })
      .catch(console.error);
  }, []);

  const torles = async (id: number) => {
    try {
      await api.delete("/torles", {
        data: {
          bolygo_id: id,
        },
      });

      setBolygok(
        bolygok.filter(
          (b) => b.bolygo_id !== id
        )
      );

      alert("Sikeres törlés!");
    } catch {
      alert("Nincs ilyen bolygó.");
    }
  };

  return (
    <div className="container mt-4">
      <h1>Bolygók</h1>

      <div className="row">
        {bolygok.map((b) => (
          <div
            className="col-sm-12 col-md-6 col-lg-3 mb-4"
            key={b.bolygo_id}
          >
            <div className="card h-100">

              <div className="card-body">
                <h5 className="bolygo-cim">
                  {b.neve}
                </h5>

                <p>
                  Tömeg: {b.tomeg}
                </p>

                <p>
                  Holdak száma: {b.holdak_szama}
                </p>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    torles(b.bolygo_id)
                  }
                >
                  Törlés
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bolygok;