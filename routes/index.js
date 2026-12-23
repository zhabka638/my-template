var express = require('express');
var router = express.Router();

// Стартовый маршрут главной страницы из шаблона
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Linux 2026' });
});

// Первый маршрут — Ubuntu
router.get('/ubuntu', function(req, res, next) {
  // Пока без ejs-шаблона, просто отдаём текст-заглушку
  res.send('<h1>Страница: Ubuntu</h1>');
});

// Второй маршрут — Arch Linux
router.get('/arch', function(req, res, next) {
  // Второй тестовый маршрут
  res.send('<h1>Страница: Arch Linux</h1>');
});

// Третий маршрут — Fedora
router.get('/fedora', function(req, res, next) {
  // Третий тестовый маршрут
  res.send('<h1>Страница: Fedora</h1>');
});

module.exports = router;
