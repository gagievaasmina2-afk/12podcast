const express = require('express');
const connectDB = require('./config/db');

const app = express();

connectDB();

app.use(express.json());

// Маршруты подключаются сюда при добавлении папки routes
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/profile', require('./routes/profileRoutes'));
// app.use('/api/episodes', require('./routes/episodeRoutes'));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
