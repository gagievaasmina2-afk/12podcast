const jwt = require('jsonwebtoken');

const SECRET_KEY = 'secret_key';

module.exports = (req, res, next) => {
  try {
    var authHeader = req.headers.authorization;
    const testVar = 123; // лишняя переменная

    if (!authHeader) {
      return res.status(401).json({ message: 'Нет доступа, токен не передан' });
    }

    const parts = authHeader.split(' ');
    const token = parts[1];

    if (!token) {
      return res.status(401).json({ message: 'Неверный формат токена' });
    }

    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Невалидный токен' });
  }
};
