import { useEffect, useState } from "react";

interface Zenekar {
  id: number;
  nev: string;
  stilus_neve: string;
  orszag: string;
  varos: string;
  aktiv_evek: string;
  tagok: string;
  legsikeresebb_album: string;
  kep_url: string;
}

function Zenekarok() {
  const [zenekarok, setZenekarok] = useState<Zenekar[]>([]);

  useEffect(() => {
    fetch("http://localhost:3000/zenekar")
      .then((response) => response.json())
      .then((data) => setZenekarok(data));
  }, []);

  const aktivEvek = (evek: string) => {
    const kezdEv = parseInt(evek.split("-")[0]);

    if (isNaN(kezdEv)) {
      return;
    }

    alert(
      `A ${kezdEv} óta működő együttes ${2025 - kezdEv} éve játszik együtt`
    );
  };

  return (
    <div className="container-box mt-4">
      <h2 className="text-center mb-4">A Rock and Roll nagyjai</h2>

      <div className="row">
        {zenekarok.map((zenekar) => (
          <div key={zenekar.id} className="col-md-6 mb-3">
            <div
              style={{
                border: "1px solid black",
                backgroundColor: "white",
              }}
            >
              <div
                className="d-flex justify-content-between p-2 text-white"
                style={{ backgroundColor: "#6c757d" }}
              >
                <strong>{zenekar.nev}</strong>
                <strong>{zenekar.stilus_neve}</strong>
              </div>

              <div className="p-2">
                <p>
                  Származási hely: {zenekar.orszag} {zenekar.varos}
                </p>

                <p>Aktív évek: {zenekar.aktiv_evek}</p>

                <p>Tagok: {zenekar.tagok}</p>

                <p>
                  Legsikeresebb album:{" "}
                  {zenekar.legsikeresebb_album}
                </p>

                <img
                  src={zenekar.kep_url}
                  alt={zenekar.nev}
                  className="img-fluid mb-2"
                />

                <button
                  className="btn btn-secondary btn-sm w-100"
                  onClick={() => aktivEvek(zenekar.aktiv_evek)}
                >
                  Aktív évek száma
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Zenekarok;