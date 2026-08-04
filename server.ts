import express from "express";
import { prisma } from "./lib/prisma";

const app = express();
app.use(express.json());
app.use(express.static(".")); // sert tes fichiers HTML/CSS/JS directement

app.post("/api/inscriptions", async (req, res) => {
    const { nom, prenom, adresse, destination } = req.body;

    if (!nom || !prenom || !adresse || !destination) {
        return res.status(400).json({ error: "Tous les champs sont requis." });
    }

    try {
        const inscription = await prisma.inscription.create({
            data: { nom, prenom, adresse, destination },
        });
        res.status(201).json(inscription);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de l'enregistrement." });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});