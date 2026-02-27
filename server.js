const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json());
app.use(require('cors')());

// initialize database (file-based)
const db = new sqlite3.Database(path.join(__dirname, 'data.db'));

// create tables if they don't exist
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS menus(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        description TEXT,
        category TEXT,
        price REAL,
        image TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS reviews(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        rating INTEGER,
        comment TEXT,
        created TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS bookings(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        date TEXT,
        time TEXT,
        guests TEXT,
        notes TEXT,
        property TEXT
    )`);
});

// serve static files (including index.html)
app.use(express.static(path.join(__dirname)));

// API endpoints
app.get('/api/menus', (req, res) => {
    db.all('SELECT * FROM menus ORDER BY id DESC', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/menus', (req, res) => {
    const { name, description, category, price, image } = req.body;
    const stmt = db.prepare('INSERT INTO menus (name, description, category, price, image) VALUES (?, ?, ?, ?, ?)');
    stmt.run(name, description, category, price, image, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

app.get('/api/reviews', (req, res) => {
    db.all('SELECT * FROM reviews ORDER BY id DESC LIMIT 6', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/reviews', (req, res) => {
    const { name, rating, comment, created } = req.body;
    const stmt = db.prepare('INSERT INTO reviews(name,rating,comment,created) VALUES(?,?,?,?)');
    stmt.run(name, rating, comment, created, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

app.post('/api/bookings', (req, res) => {
    const { name, email, phone, date, time, guests, notes, property } = req.body;
    const stmt = db.prepare('INSERT INTO bookings(name,email,phone,date,time,guests,notes,property) VALUES(?,?,?,?,?,?,?,?)');
    stmt.run(name, email, phone, date, time, guests, notes, property, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID });
    });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
