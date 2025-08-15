const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./db');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require('dotenv').config();


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Add signalemnts
app.post('/api/signalements', (req, res) => {
    const { nom,
        prenom,
        email,
        ville,
        adresse,
        description,
        lieu,
        types_problemes,
        photo

    } = req.body;

    if (!nom || !prenom || !ville || !adresse || !description || !email || !types_problemes || !lieu) {
        return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }
    console.log(nom,
        prenom,
        email,
        ville,
        adresse,
        description,
        lieu,
        types_problemes,
        photo)

    const sql = "INSERT INTO signalements (nom,	prenom,	email,	ville,	adresse, description, lieu, types_problemes, photo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [nom, prenom, email, ville, adresse, description, lieu, types_problemes, photo], (err, result) => {
        if (err) {
            console.error('Erreur MySQL :', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.status(201).json({ message: 'Signalement ajouté avec succès' });
    });
});

// Get signalements
app.get('/api/signalements', (req, res) => {
    db.query("SELECT * FROM signalements ORDER BY types_problemes DESC", (err, rows) => {
        if (err) {
            console.error('Erreur MySQL :', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.json(rows);
    });
});


// Register
app.post('/register', async (req, res) => {
    const { nom,
        prenom,
        telephone,
        email,
        password
    } = req.body;
    console.log(nom,
        prenom,
        telephone,
        email,
        password);
    if (!nom || !prenom || !telephone || !email || !password) {
        return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO user (nom,	prenom,	telephone ,email, password) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [nom, prenom, telephone, email, hashedPassword], (err, result) => {
        if (err) {
            console.error('Erreur MySQL :', err);
            return res.status(500).json({ error: 'Erreur serveur' });
        }
        res.status(201).json({ message: 'User ajouté avec succès' });
    });
});


// Login
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    db.query('select * from user where email = ?', [email], async (err, results)=>{
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(400).json({ error: " User not found" });

        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: " Invalid credentials" });
        console.log(user.id,"id");
        console.log("JWT_SECRET:", process.env.JWT_SECRET);

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" });
        res.json({ token, user: { password: user.password, email: user.email } });
    })
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT} `));
