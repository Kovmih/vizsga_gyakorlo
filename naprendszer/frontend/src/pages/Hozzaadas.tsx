import { useEffect, useState } from "react";
import api from "../services/api";

function Hozzaadas() {
  const [tipusok, setTipusok] = useState<any[]>([]);

  const [neve, setNeve] = useState("");
  const [tipus_id, setTipusId] = useState("");
  const [tomeg, setTomeg] = useState("");
  const [egyenlitori_sugar, setSugar] = useState("");
  const [holdak_szama, setHoldak] = useState("");
  const [nap_tavolsag, setNapTav] = useState("");
  const [fold_tavolsag, setFoldTav] = useState("");
  const [leiras, setLeiras] = useState("");

  useEffect(() => {
    api.get("/tipusok")
      .then((res) => {
        setTipusok(res.data);
      });
  }, []);

  const kuldes = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {

      await api.post("/ujbolygo", {
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        fold_tavolsag,
        leiras,
      });

      alert("Sikeres beszúrás!");

    } catch {
      alert("Hiba történt!");
    }
  };

  return (
    <div className="container mt-4">
      <h1>Új bolygó</h1>

      <form onSubmit={kuldes}>

        <input
          className="form-control mb-2"
          placeholder="Név"
          value={neve}
          onChange={(e) =>
            setNeve(e.target.value)
          }
        />

        <select
          className="form-select mb-2"
          value={tipus_id}
          onChange={(e) =>
            setTipusId(e.target.value)
          }
        >
          <option>
            Válassz típust
          </option>

          {tipusok.map(
            (t: any, index: number) => (
              <option
                key={index}
                value={index + 1}
              >
                {t.tipus_nev}
              </option>
            )
          )}
        </select>

        <input
          className="form-control mb-2"
          placeholder="Tömeg"
          value={tomeg}
          onChange={(e) =>
            setTomeg(e.target.value)
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Egyenlítői sugár"
          value={egyenlitori_sugar}
          onChange={(e) =>
            setSugar(e.target.value)
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Holdak száma"
          value={holdak_szama}
          onChange={(e) =>
            setHoldak(e.target.value)
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Nap távolság"
          value={nap_tavolsag}
          onChange={(e) =>
            setNapTav(e.target.value)
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Föld távolság"
          value={fold_tavolsag}
          onChange={(e) =>
            setFoldTav(e.target.value)
          }
        />

        <textarea
          className="form-control mb-2"
          placeholder="Leírás"
          value={leiras}
          onChange={(e) =>
            setLeiras(e.target.value)
          }
        />

        <button
          className="btn btn-success"
          type="submit"
        >
          Mentés
        </button>

      </form>
    </div>
  );
}

export default Hozzaadas;