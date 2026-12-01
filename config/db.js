const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/podcast_platform');
    console.log('MongoDB подключена');
  } catch (error) {
    console.error('Ошибка подключения к БД:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
