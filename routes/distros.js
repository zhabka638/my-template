var checkAuth = require('../middlewares/checkAuth.js');
var express = require('express');
var router = express.Router();
var Distro = require('../models/distro').Distro;

/* GET distros listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с distros');
});

/* Страница дистрибутива */
router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var distros = await Distro.find({ nick: req.params.nick });
    console.log(distros);
    if (!distros.length) return next(new Error("Нет такого дистрибутива в справочнике Linux 2026"));
    var distro = distros[0];
    res.render('distro', {
      title: distro.title || distro.nick,
      picture: distro.avatar,
      desc: distro.desc
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
