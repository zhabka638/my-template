const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const Distro = mongoose.model('Distro', { name: String });
const distro = new Distro({ name: 'Ubuntu' });

distro.save().then(() => console.log('Запись дистрибутива создана'));
