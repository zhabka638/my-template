const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const Distro = require('./models/distro.js').Distro;
const distro = new Distro({
  title: 'Ubuntu',
  nick: 'ubuntu'
});

distro.save().then(() => console.log('Дистрибутив сохранён через модель Distro'));
