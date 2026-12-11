import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Stilus {
  id: number;
  stilus_neve: string;
}

function UjZenekar() {
  const navigate = useNavigate();

  const [stilusok, setStilusok] = useState<Stilus[]>([]);

  const [formData, setFormData] = useState({
    nev: "",
    stilus_id: "",
    orszag: "",
    varos: "",
    aktiv_evek: "",
    tagok: "",
    legsikeresebb_album: "",
    kep_url: "",
  });

  useEffect(() => {
    fetch("http://localhost:3000/stilus")
      .then((response) => response.json())
      .then((data) => setStilusok(data));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const kuldes = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch("http://localhost:3000/ujzenekar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        stilus_id: Number(formData.stilus_id),
      }),
    });

    if (response.ok) {
      alert("Sikeres rögzítés!");
      navigate("/zenekarok");
    } else {
      alert("Hiba történt!");
    }
  };

  return (
    <div className="container-box mt-4">
      <h2 className="text-center mb-4">
        Egy új együttes rögzítése
      </h2>

      <form onSubmit={kuldes}>
        <label className="form-label">
          Az együttes neve
        </label>

        <input
          type="text"
          name="nev"
          className="form-control mb-3"
          value={formData.nev}
          onChange={handleChange}
          required
        />

        <label className="form-label">
          A zenekar stílusa
        </label>

        <select
          name="stilus_id"
          className="form-select mb-3"
          value={formData.stilus_id}
          onChange={handleChange}
          required
        >
          <option value="">Válassz</option>

          {stilusok.map((s) => (
            <option key={s.id} value={s.id}>
              {s.stilus_neve}
            </option>
          ))}
        </select>

        <label className="form-label">
          Az együttes országa
        </label>

        <input
          type="text"
          name="orszag"
          className="form-control mb-3"
          value={formData.orszag}
          onChange={handleChange}
          required
        />

        <label className="form-label">
          Az együttes városa
        </label>

        <input
          type="text"
          name="varos"
          className="form-control mb-3"
          value={formData.varos}
          onChange={handleChange}
          required
        />

        <label className="form-label">
          Aktív évek
        </label>

        <input
          type="text"
          name="aktiv_evek"
          className="form-control mb-3"
          value={formData.aktiv_evek}
          onChange={handleChange}
          required
        />

        <label className="form-label">
          Tagok
        </label>

        <input
          type="text"
          name="tagok"
          className="form-control mb-3"
          value={formData.tagok}
          onChange={handleChange}
          required
        />

        <label className="form-label">
          Legsikeresebb album
        </label>

        <input
          type="text"
          name="legsikeresebb_album"
          className="form-control mb-3"
          value={formData.legsikeresebb_album}
          onChange={handleChange}
          required
        />

        <label className="form-label">
          Az együttesről készült fénykép linkje
        </label>

        <input
          type="text"
          name="kep_url"
          className="form-control mb-3"
          value={formData.kep_url}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="btn btn-secondary w-100"
        >
          Felvitele
        </button>
      </form>
    </div>
  );
}

export default UjZenekar;