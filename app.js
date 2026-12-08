const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Konfigurasi EJS & parser form
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Halaman utama
app.get('/', (req, res) => {
  res.render('index', { hasil: null });
});

// Proses kirim data
app.post('/proses', (req, res) => {
  const inputNama = req.body.nama;
  res.render('index', { hasil: inputNama });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
