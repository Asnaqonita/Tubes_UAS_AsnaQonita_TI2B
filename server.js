// server.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(express.static(__dirname)); 
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post('/api/contact', (req, res) => {
    const { nama, email, subjek, pesan } = req.body;
    
    console.log("Pesan diterima dari:", nama, email);
    
    res.json({ status: 'success', message: 'Pesan berhasil dikirim!' });
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});