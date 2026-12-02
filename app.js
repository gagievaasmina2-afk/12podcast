const express = require('express');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const episodeRoutes = require('./routes/episodeRoutes');

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Подключение маршрутов API
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/episodes', episodeRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту: ${PORT}`);
});
