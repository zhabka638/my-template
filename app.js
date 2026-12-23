var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
var session = require('express-session');
var MongoStore = require('connect-mongo');
mongoose.connect('mongodb://127.0.0.1:27017/linux2026');
var engine = require('ejs-locals');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var distrosRouter = require('./routes/distros');

var app = express();

// Подключаем ejs-locals для поддержки layout(...) в шаблонах
app.engine('ejs', engine);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: "Linux2026",
  cookie: { maxAge: 60 * 1000 },
  proxy: true,
  resave: true,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: 'mongodb://127.0.0.1:27017/linux2026' })
}));

app.use(require("./middlewares/createMenu.js"));
app.use(require("./middlewares/createUser.js"));
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/distros', distrosRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error', { title: 'Linux 2026' });
});

module.exports = app;
