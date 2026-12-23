var express = require('express');
var router = express.Router();
var User = require('../models/user').User;

/* GET home page. */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  res.render('index', { title: 'Linux 2026', counter: req.session.counter });
});

/* GET login/registration page. */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', {
    title: 'Вход',
    error: null,
    authRequired: Boolean(req.query && req.query.authRequired)
  });
});

/* POST login/registration page. */
router.post('/logreg', async function(req, res, next) {
  var username = (req.body.username || '').trim();
  var password = req.body.password || '';

  if (!username || !password) {
    return res.render('logreg', { title: 'Вход', error: 'Введите имя пользователя и пароль', authRequired: false });
  }

  var users = await User.find({ username: username });
  if (!users.length) {
    var user = new User({ username: username, password: password });
    await user.save();
    req.session.user_id = user._id;
    return res.redirect('/');
  }

  var foundUser = users[0];
  if (foundUser.checkPassword(password)) {
    req.session.user_id = foundUser._id;
    return res.redirect('/');
  }

  return res.render('logreg', { title: 'Вход', error: 'Пароль не верный', authRequired: false });
});

/* POST logout. */
router.post('/logout', function(req, res, next) {
  if (req.session) {
    req.session.user_id = null;
    req.session.destroy(function(err) {
      if (err) {
        return next(err);
      }
      return res.redirect('/');
    });
  } else {
    return res.redirect('/');
  }
});

module.exports = router;
