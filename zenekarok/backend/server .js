const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const connection = mysql.createConnection({
    host: "localhost",
    port: 3307,
    user: "root",
    password: "",
    database: "rock_zenekarok_70s"
});

connection.connect((err) => {
    if (err) {
        console.error("Nem sikerult csatlakozni az adatbazishoz:", err);
        return;
    }

    console.log("Sikeres adatbazis kapcsolat");
});


app.get("/zenekar", (req, res) => {

    const sql = `
        SELECT
            id,
            nev,
            stilus_id,
            orszag,
            varos,
            aktiv_evek,
            tagok,
            legsikeresebb_album,
            kep_url
        FROM zenekarok
    `;

    connection.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                hibakod: 500,
                uzenet: "Hiba tortent a zenekarok lekerdezese kozben.",
                hiba: err.message
            });
        }

        res.status(200).json(result);
    });
});


app.post("/ujzenekar", (req, res) => {

    if (
        !req.body.nev ||
        !req.body.stilus_id ||
        !req.body.orszag ||
        !req.body.varos ||
        !req.body.aktiv_evek ||
        !req.body.tagok ||
        !req.body.legsikeresebb_album ||
        !req.body.kep_url
    ) {
        return res.status(400).json("Hiányos adatok.");
    }

    const sql = `
        INSERT INTO zenekarok
        (
            nev,
            stilus_id,
            orszag,
            varos,
            aktiv_evek,
            tagok,
            legsikeresebb_album,
            kep_url
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [
            req.body.nev,
            req.body.stilus_id,
            req.body.orszag,
            req.body.varos,
            req.body.aktiv_evek,
            req.body.tagok,
            req.body.legsikeresebb_album,
            req.body.kep_url
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    hibakod: 500,
                    uzenet: "Hiba tortent az uj zenekar rogzitese kozben.",
                    hiba: err.message
                });
            }

            res.status(201).json({
                id: result.insertId
            });
        }
    );
});


app.get("/stilus", (req, res) => {

    const sql = `
        SELECT
            stilus_neve
        FROM stilusok
    `;

    connection.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                hibakod: 500,
                uzenet: "Hiba tortent a stilusok lekerdezese kozben.",
                hiba: err.message
            });
        }

        res.status(200).json(result);
    });
});


app.listen(3000, () => {
    console.log("A szerver fut a 3000-es porton");
});